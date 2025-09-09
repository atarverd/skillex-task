import { Typography, Row, Col, InputNumber, Button, Table } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTotalStake } from "../../redux/store/global.slice";
import BetsFormItem from "./BetsFormItem";
import { useCalculateCombinations } from "../../hooks/useCalculateCombinations";

const BetsForm = () => {
  const dispatch = useDispatch();
  const { combinationsCount, totalStake, systemType } = useSelector(
    (state) => state.globalSlice,
  );
  const { getIndexCombinations } = useCalculateCombinations();

  const [items, setItems] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [totalWinnings, setTotalWinnings] = useState();

  const handleChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  useEffect(() => {
    setItems(
      Array.from(
        { length: Number(systemType?.value.split("/")[1]) },
        (_, i) => ({
          id: i,
          bet: 2.0,
          type: "CORRECT",
        }),
      ),
    );
  }, [combinationsCount]);
  useEffect(() => {
    setTableData([]);
  }, [systemType]);

  const getColumns = (combinationsCount) => {
    const betColumns = Array.from({ length: combinationsCount }, (_, i) => ({
      title: `Bet ${i + 1}`,
      dataIndex: `bet${i}`,
      key: `bet${i}`,
      render: (row = {}) => {
        const { bet, type } = row;
        const colorMapper = {
          INCORRECT: "red",
          CORRECT: "black",
          VOID: "green",
        };
        return (
          <p style={{ color: colorMapper[type] }}>
            {bet} ({type})
          </p>
        );
      },
    }));

    return [
      ...betColumns,
      { title: "Odds", dataIndex: "odds", key: "odds" },
      { title: "Winnings", dataIndex: "winnings", key: "winnings" },
    ];
  };

  const generate = () => {
    const res = getIndexCombinations();
    const betsTypes = [];

    const mappedCombinations = res.map((combo, index) => {
      const itemsCombo = combo.map((i) => items.find((item) => item.id === i));

      const odds = itemsCombo.reduce((acc, item) => {
        betsTypes.push(item.type);
        if (item.type === "CORRECT") return acc * item.bet;
        if (item.type === "VOID") return acc * 1;
        if (item.type === "INCORRECT") return 0;
        return acc;
      }, 1);
      const winnings = (totalStake / combinationsCount) * odds;

      const row = { key: index, odds, winnings };

      itemsCombo.forEach((item, i) => {
        row[`bet${i}`] = { bet: item.bet, type: item.type };
      });

      return row;
    });
    setTableData(
      mappedCombinations.map((row) => ({
        ...row,
        winnings: row.winnings.toFixed(2), // ✅ round only when storing/displaying
      })),
    );
    if (betsTypes.every((type) => type == "VOID")) {
      setTotalWinnings(totalStake);
    } else {
      setTotalWinnings(
        mappedCombinations
          .reduce((sum, row) => sum + Number(row.winnings), 0)
          .toFixed(2),
      );
    }
  };

  return (
    <Row gutter={[16, 16]} justify="start">
      <Col span={24}>
        <Row gutter={[8, 8]}>
          <Col>
            <Typography.Text>Total Stake</Typography.Text>
          </Col>
          <Col>
            <InputNumber
              min={0.01}
              addonAfter="$"
              defaultValue={100}
              onChange={(val) => dispatch(setTotalStake(val))}
            />
          </Col>
        </Row>
      </Col>

      <Col span={24}>
        <Row gutter={[8, 8]} justify="start">
          {items.map((data) => (
            <Col span={24}>
              <BetsFormItem key={data.id} data={data} onChange={handleChange} />
            </Col>
          ))}
        </Row>
      </Col>

      <Col style={{ width: "100%" }}>
        <Button block onClick={generate}>
          Generate
        </Button>
      </Col>
      {!!tableData.length && (
        <>
          <Col span={24}>
            <Table
              columns={getColumns(systemType?.value?.split("/")[0])}
              dataSource={tableData}
              size="small"
            />
          </Col>
          <Col>
            <Col>
              <Typography.Text>Total Winnings: {totalWinnings}</Typography.Text>
            </Col>
            <Col>
              <Typography.Text>Stake: {totalStake}</Typography.Text>
            </Col>
            <Col>
              <Typography.Text>
                Stake per combination:{" "}
                {(totalStake / combinationsCount).toFixed(2)}
              </Typography.Text>
            </Col>
          </Col>
        </>
      )}
    </Row>
  );
};

export default BetsForm;
