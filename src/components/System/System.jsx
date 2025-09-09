import { Col, Row, Select, Typography } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  setCombinationsCount,
  setSystemType,
} from "../../redux/store/global.slice";
import { useEffect, useState } from "react";
import React from "react";
import { useCalculateCombinations } from "../../hooks/useCalculateCombinations";

const System = () => {
  const { systemType, options } = useSelector((state) => state.globalSlice);

  const dispatch = useDispatch();
  const { combinationsCount } = useCalculateCombinations();
  const [combinations, setCombinations] = useState();

  useEffect(() => {
    if (systemType?.value) {
      const [a, b] = systemType.value.split("/");
      console.log(systemType.value.split("/"))
      const count = combinationsCount(b, a);
      
      setCombinations(count);
      dispatch(setCombinationsCount(count));
    }
  }, [systemType]);
  return (
    <Row align="middle" gutter={[8, 8]}>
      <Col>
        <Typography.Text>System</Typography.Text>
      </Col>
      <Col>
        <Select
          options={options}
          value={systemType?.value}
          onSelect={(_, opt) => {
            dispatch(setSystemType(opt));
          }}
        />
      </Col>
      <Col span={24}>
        <Typography.Text>Total combinations:{combinations} </Typography.Text>
      </Col>
    </Row>
  );
};

export default System;
