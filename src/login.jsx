import { useState } from "react";
import "./login.css";

export default function Login({ setIsLoggedIn }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginPass, setLoginPass] = useState("");

  const loginUser = (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginPass("");
    if (username === "phila" && password === "1234") {
      setLoginPass(`Welcome ${name}, please wait`);
      setIsLoggedIn(true);
    } else setLoginError(`Sorry ${name}, wrong credentials`);
    return false;
  };
  
  

  return (
    <>
    <div className="login"> 
      <h1>Login-page</h1>
      <form onSubmit={loginUser}>
        <fieldset>
          <legend>Enter Your Login Details</legend>
          <label>Your NAME</label>
          <input
            type="text"
            value={name}
            placeholder="Enter Your Name"
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            value={email}
            placeholder="Enter Your Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Your Username</label>
          <input
            type="text"
            value={username}
            placeholder="Enter Your Username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Your Password</label>
          <input
            type="password"
            value={password}
            placeholder="Enter Your Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button>Login</button>
          <p style={{ color: "red" }}>{loginError}</p>
          <p style={{ color: "green" }}>{loginPass}</p>
        </fieldset>
    
      </form>
      </div>
    </>
  );
}
