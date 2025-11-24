import PlayerList from "./PlayerList";
import Counter, { RefCounter } from "./Counter";
import Profile from "./Profile";
import Stopwatch from "./StopWatch";

import useInterval from "./hooks/useInterval";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"

const getCurrentDate = () => new Date();

const App = () => {
  let date = useInterval(1000, getCurrentDate)
  return (
    <>
      {/* <PlayerList /> */}
      {/* <Profile /> */}
      <div style={{marginTop: "40px"}}>
        <p>The current date is {date.toLocaleString()}</p>
        {/* <Counter /> */}
        {/* <RefCounter /> */}
        {/* <Stopwatch /> */}
      </div>
      <br />
    </>
  );
};

export default App;
