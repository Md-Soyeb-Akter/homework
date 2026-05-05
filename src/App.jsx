import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=5")
      .then((res) => res.json())
      .then((data) => setUsers(data.results))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1> people </h1>

      <div className="card-container">
        {users.map((user, index) => (
          <div className="card" key={index}>
            <img src={user.picture.large} alt="user" />
            <h2>
              {user.name.first} {user.name.last}
            </h2>
            <p>Email: {user.email}</p>
            <p>Country: {user.location.country}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;