import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMessages, sendMessage } from '../../redux/messageSlice';
import "./ChatWindow.css";
import useGetRealtimeMessage from '../../hooks/useGetRealtimeMessage';

const ChatWindow = () => {
  useGetRealtimeMessage()
  const dispatch = useDispatch();
  const selectedUser = useSelector((state) => state.user.selectedUser);
  const authUser = useSelector((state) => state.user.authUser);
  const { items: messages } = useSelector((state) => state.messages);

  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    if (selectedUser && authUser) {
      dispatch(fetchMessages(selectedUser._id));
    }
  }, [dispatch, selectedUser, authUser]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    dispatch(
      sendMessage({
        receiverId: selectedUser._id,
        message: newMessage,
        senderId: authUser._id,
      })
    );

    setNewMessage('');
  };

  if (!selectedUser) {
    return (
      <div className="chatwindow-container d-flex flex-column flex-grow-1 justify-content-center align-items-center">
        <p className="text-muted">Select a user to start chatting.</p>
      </div>
    );
  }

  return (
    <div className="chatwindow-container d-flex flex-column flex-grow-1">
      <div className="chat-header d-flex align-items-center">
        <img
          src={selectedUser.profilePhoto}
          alt={selectedUser.fullName}
          className="rounded-circle me-2"
          style={{ width: 40, height: 40, objectFit: 'cover' }}
        />
        <div>
          <h6 className="mb-0">{selectedUser.fullName}</h6>
          <small className="text-muted">@{selectedUser.username}</small>
        </div>
      </div>

      <div className="chat-body">
        {messages.length === 0 ? (
          <p className="text-muted">No messages yet.</p>
        ) : (
          messages.map((msg, index) => {
            const isSender = msg.senderId === authUser._id;
            const profilePhoto = isSender ? authUser.profilePhoto : selectedUser.profilePhoto;
            const time = new Date(msg.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={index}
                className={`d-flex ${isSender ? 'justify-content-end' : 'justify-content-start'}`}
              >
                {!isSender && (
                  <img
                    src={profilePhoto || '/default-avatar.png'}
                    alt="Profile"
                    className="message-avatar me-2"
                  />
                )}
                <div className={isSender ? 'message-sent' : 'message-received'}>
                  <div>{msg.message}</div>
                  <div className="message-time text-end mt-1">
                    <small className="text-muted">{time}</small>
                  </div>
                </div>
                {isSender && (
                  <img
                    src={profilePhoto || '/default-avatar.png'}
                    alt="Profile"
                    className="message-avatar ms-2"
                  />
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="chat-footer">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="btn btn-primary" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;