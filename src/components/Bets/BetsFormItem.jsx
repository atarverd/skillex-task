import React from "react";
import { Typography, Row, Col, Radio, InputNumber } from "antd";
import { options } from "./BetsForm.data";

const BetsFormItem = ({ data, onChange }) => {
  return (
    <Row gutter={[8, 8]} align="middle">
      <Col>
        <Typography.Text>Odd {data.id}</Typography.Text>
      </Col>
      <Col>
        <InputNumber
          min={0.01}
          value={data.bet}
          onChange={(val) => onChange(data.id, "bet", val)}
        />
      </Col>
      <Col>
        <Radio.Group
          options={options}
          value={data.type}
          onChange={(e) => onChange(data.id, "type", e.target.value)}
        />
      </Col>
    </Row>
  );
};

export default BetsFormItem;
