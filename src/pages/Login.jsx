import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleLogin() {

    if (username === "testuser" && password === "Test123") {

      localStorage.setItem("loggedIn", "true");

      navigate("/list");

    } else {

      alert("Invalid credentials");

    }

  }

  return (

    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h2>Employee Dashboard Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>

  );

}

export default Login;