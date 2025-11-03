// src/hooks/useGetOtherUsers.js
import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setOtherUsers } from "../redux/userSlice";

const useGetOtherUsers = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchOtherUsers = async () => {
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get("https://chat-app-6z87.onrender.com/api/v1/user/");
        dispatch(setOtherUsers(res.data));
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    };

    fetchOtherUsers();
  }, [dispatch]);
};

export default useGetOtherUsers;
