import { useEffect } from "react";
import System from "./components/System/System";
import { useDispatch } from "react-redux";
import { setOptions, setSystemType } from "./redux/store/global.slice";
import { systemTypes } from "./components/System/System.data";
import { Col, Row } from "antd";
import BetsForm from "./components/Bets/BetsForm";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const options = systemTypes.map((opt) => ({
      value: opt,
      label: opt.split("/").join(" from "),
    }));
    dispatch(setOptions(options));
    dispatch(setSystemType(options[0]));
  }, []);

  return (
    <Row>
      <Col span={6}>
        <System />
      </Col>
      <Col span={18}>
        <BetsForm />
      </Col>
    </Row>
  );
}

export default App;
