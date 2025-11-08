import { useState } from "react";
import scss from "./quantity.module.scss";

const Quantity = () => {
  const [count, setCount] = useState(1);
  const increase = () => {
    setCount(count + 1);
  };
  const decrease = () => {
    setCount(count > 1 ? count - 1 : count);
  };
  return (
    <div className={scss.quantity}>
      <span>Quantity</span>
      <div className={scss.btns}>
        <button onClick={decrease}>-</button>
        <p>{count}x</p>
        <button onClick={increase}>+</button>
      </div>
    </div>
  );
};

export default Quantity;
