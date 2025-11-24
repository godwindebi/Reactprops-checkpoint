import { useState, useRef, useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [username, setUsername] = useState("jimmy");

  const inputRef = useRef(null);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (count === 0) return;
    setCount((prev) => prev - 1);
  };

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  useEffect(() => {
    inputRef.current.focus();
  }, [inputRef]);

  return (
    <div style={{ maxWidth: "500px", marginLeft: "auto", marginRight: "auto" }}>
      <h3>Counter App {inputRef.current}</h3>
      <div>
        <p className="counter-display">{count}</p>
        <p className="counter-display">{username}</p>

        <div className="counter-btns">
          <button className="increment-btn" onClick={handleIncrement}>
            Increment
          </button>
          <button className="increment-btn" onClick={handleDecrement}>
            Decrement
          </button>
        </div>
        <input
          type="text"
          value={username}
          onChange={(event) => handleChange(event)}
        />
        <input ref={inputRef} />
      </div>
    </div>
  );
};

const RefCounter = () => {
  let ref = useRef(0);

  function handleClick() {
    ref.current = ref.current + 1;
    alert("You clicked " + ref.current + " times!");
  }

  return (
    <>
      <button onClick={handleClick}>Click me!</button>
      <h3>{ref.current}</h3>
    </>
  );
};

export { RefCounter };

export default Counter;
