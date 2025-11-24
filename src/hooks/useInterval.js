import { useState, useEffect } from "react";

function useInterval(timeout, getValue) {
  const [value, setValue] = useState(getValue);
  useEffect(() => {
    const intervalID = setInterval(() => setValue(getValue()), timeout);
    return function () {
      clearInterval(intervalID);
    };
  }, []);
  return value;
}

export default useInterval;
