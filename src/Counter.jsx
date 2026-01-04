import { useState } from "react";
import './Counter.css'
const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="count">
      <h2 id="head">Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
     <button onClick={() => { if (count > 0) {setCount(count - 1);}  }}> -</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};
export default Counter;