import { useState, useEffect, useRef } from "react";
import profileImg from "./assets/profile-pic.jpeg";

const Profile = () => {
  const [personProfile, setPersonProfile] = useState({
    fullName: "Esosa Jimmy",
    bio: "Hello, I am a software developer trainee",
    imgSrc: profileImg,
    profession: "Software Developer",
  });

  const [shows, setShows] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  let localVar = 9;

  localVar = 67;

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [todo, setTodo] = useState(null);

  const [todoId, setTodoId] = useState(1)

  const toggleProfile = () => {
    setShows((prev) => !prev);
  };

  const handleTodoChange = (e) => {
    if(e.target.value) setTodoId(parseInt(e.target.value))
  }

  useEffect(() => {
    // fetch
    const fetchUsers = async () => {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data);
      setLoading(false);
      // console.log(data)
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchTodo = async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`);
      const data = await res.json();
      setTodo(data);
      // console.log(data)
    };

    fetchTodo();
  }, [todoId]);

  return (
    <div
      style={{ maxWidth: "1000px", marginLeft: "auto", marginRight: "auto" }}
    >
      <h4>{loading ? "loading" : "Successful"}</h4>
      {todo ? (
        <div>
          <h3>{todo.id}</h3>
          <h3>{todo.title}</h3>
          {todo && <p>{todo.completed ? "completed" : "Not completed"}</p>}
          <input value={todoId} onChange={(e) => handleTodoChange(e)} type="number" ></input>
        </div>
      ) : (
        <p>fetching todo</p>
      )}

      {users.length > 0 ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "5px",
          }}
        >
          {users.map((user) => (
            <div style={{ marginTop: "5px", width: "300px" }}>
              <img src={profileImg} alt={user.name} />
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>{`${user.name} lives in ${user.address.suite} ${user.address.street} ${user.address.city}`}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: "green", fontWeight: "700px", fontStyle: "italic" }}>
          loading data
        </p>
      )}
      <h3>Profile</h3>
      <h4>{loading ? "loading" : "Successful"}</h4>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button className="increment-btn" onClick={toggleProfile}>
          {shows ? "hide profile" : "show profile"}
        </button>
        <span style={{ color: "blue", fontWeight: "600px" }}>
          {timeElapsed}
        </span>
      </div>
      {shows && (
        <div style={{ marginTop: "5px" }}>
          <img src={personProfile.imgSrc} alt={personProfile.fullName} />
          <h3>{personProfile.fullName}</h3>
          <p>{personProfile.bio}</p>
          <p>{personProfile.profession}</p>
        </div>
      )}
    </div>
  );
};

export default Profile;

/*
Create a project using create-react-app.
Transform the App.js into a class-based component.
Implement a state for this class containing a Person ={ fullName,bio, imgSrc, profession} and a boolean shows.
Add a button that toggles the show state. When the show state is true, the person's profile will appear.
Create a field that shows the time interval since the last component was mounted using the component lifecycle.
Hint: use the setInterval method.
*/
