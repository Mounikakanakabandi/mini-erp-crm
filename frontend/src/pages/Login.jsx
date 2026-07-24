import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const users = [
    {
      username: "admin",
      password: "admin",
      role: "Admin",
    },
    {
      username: "sales",
      password: "sales",
      role: "Sales",
    },
    {
      username: "warehouse",
      password: "warehouse",
      role: "Warehouse",
    },
    {
      username: "accounts",
      password: "accounts",
      role: "Accounts",
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    );

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", user.role);
      localStorage.setItem("username", user.username);

      alert(`${user.role} Login Successful`);

      navigate("/");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f4f6f9",
      }}
    >
      <div
        style={{
          width: "380px",
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>
          Mini ERP + CRM Login
        </h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "20px",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "15px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "20px",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            Login
          </button>
        </form>

        <hr style={{ margin: "20px 0" }} />

        <h4>Demo Login Credentials</h4>

        <p>
          <b>Admin</b><br />
          Username : admin<br />
          Password : admin
        </p>

        <p>
          <b>Sales</b><br />
          Username : sales<br />
          Password : sales
        </p>

        <p>
          <b>Warehouse</b><br />
          Username : warehouse<br />
          Password : warehouse
        </p>

        <p>
          <b>Accounts</b><br />
          Username : accounts<br />
          Password : accounts
        </p>
      </div>
    </div>
  );
}

export default Login;