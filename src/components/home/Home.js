import React from 'react';
import './Home.css';
import UserList from '../userlist.js/UserList';
import ChatWindow from '../chatwindow/ChatWindow';
const Home = () => {

  return (
    <div className="home-container d-flex">
      <UserList />
      <ChatWindow />
    </div>
  );
};

export default Home;

