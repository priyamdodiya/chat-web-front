import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Register from '../components/register/Register';
import Login from '../components/login/Login';
import Home from "../components/home/Home";
import Profile from "../profile/Profile";
import PrivateRoute from './PrivateRoute';

const RouterApp = () => {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route path="/" element={
        <PrivateRoute>
          <Home />
        </PrivateRoute>
      } />

      <Route path="/profile" element={
        <PrivateRoute>
          <Profile />
        </PrivateRoute>
      } />

      {/* Default redirect */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default RouterApp;
