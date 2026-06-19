import { useEffect, useState } from "react";

function Fetch() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("backend-production-26b2.up.railway.app/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>Student</h1>

      {users.map((user) => (
        <div key={user.id}>
          <img src={user.imageurl} alt={user.name} width="150" />

          <p>Name: {user.name}</p>
          <p>Age: {user.age}</p>
          <p>ID: {user.id}</p>
          <p>College: {user.clg}</p>
          <p>Phone: {user.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default Fetch;