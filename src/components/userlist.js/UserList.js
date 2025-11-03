import { useDispatch, useSelector } from 'react-redux';
import useOtherUsers from '../../hooks/useGetOtherUsers';
import { selectedUser as setSelectedUser } from '../../redux/userSlice';
import "./UserList.css";
import { useState, useMemo, useEffect } from 'react';
import { toast } from 'react-toastify';

const UserList = () => {
  const [search, setSearch] = useState("");
  useOtherUsers();
  const dispatch = useDispatch();

  const users = useSelector((state) => state.user.otherUsers);
  const selected = useSelector((state) => state.user.selectedUser);
  const onlineUsers = useSelector((state) => state.user.onlineUsers);

  useEffect(() => {
    console.log("Online users:", onlineUsers);
  }, [onlineUsers]);

  const selectedUserHandler = (user) => {
    dispatch(setSelectedUser(user));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    const match = users.find((user) =>
      user.fullName.toLowerCase().includes(search.toLowerCase())
    );

    if (!match) {
      toast.error("User not found");
    }
  };

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    return users.filter((user) =>
      user.fullName.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, users]);

  if (!users || users.length === 0) {
    return <p className="text-center mt-3">No users available</p>;
  }

  return (
    <div className="userlist-container border-end bg-white">
      <div className="userlist-search px-3 py-2">
        <form onSubmit={handleSearch}>
          <div className="search-input-group">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="form-control userlist-search-input"
            />
            <button className="btn btn-primary userlist-search-button" type="submit">
              Search
            </button>
          </div>
        </form>
      </div>

      <div className="list-group list-group-flush">
        {filteredUsers.map((user) => {
const isOnline = Array.isArray(onlineUsers) && onlineUsers.includes(user._id);
          return (
            <button
              key={user._id}
              className={`list-group-item list-group-item-action d-flex align-items-center userlist-item ${
                selected && selected._id === user._id ? 'selected-user' : ''
              }`}
              type="button"
              onClick={() => selectedUserHandler(user)}
            >
              <div className="userlist-avatar-wrapper position-relative me-3">
                <img
                  src={user.profilePhoto}
                  alt={user.fullName}
                  className="rounded-circle"
                  style={{ width: 48, height: 48, objectFit: 'cover' }}
                />
                {isOnline && <span className="status-dot online"></span>}
              </div>

              <div>
                <h6 className="mb-0">{user.fullName}</h6>
                <small className="text-muted">{user.username}</small>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default UserList;