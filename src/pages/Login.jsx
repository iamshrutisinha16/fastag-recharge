import React from "react";

const Login = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "22rem" }}>
        <h4 className="text-center mb-3">Login</h4>
        <input className="form-control mb-3" type="text" placeholder="Email" />
        <input className="form-control mb-3" type="password" placeholder="Password" />
        <button className="btn btn-primary w-100">Login</button>
      </div>
    </div>
  );
};

export default Login;
