import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../../redux/userSlice';
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`https://chat-app-6z87.onrender.com/api/v1/user/login`, user, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      })
      toast.success(res.data.message, {
        position: "top-right"
      })
      dispatch(setAuthUser(res.data))
      navigate("/")
    } catch (error) {
      toast.error(error.response.data.message)
    }

    setUser({
      username: "",
      password: "",
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ height: "calc(100vh - 70px)" }}>
      <form className="border p-4 rounded shadow" onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "400px" }}>
        <h3 className="mb-4 text-center">Login</h3>

        <div className="mb-3">
          <label htmlFor="username" className="form-label">Username</label>
          <input type="text" className="form-control" id="username" placeholder="Enter username" value={user.username}
            onChange={handleChange} name='username' required />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" placeholder="Enter password" value={user.password}
            onChange={handleChange} name='password' required />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
        <p className="mt-3 text-center">
          Don’t have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  )
}
export default Login;

