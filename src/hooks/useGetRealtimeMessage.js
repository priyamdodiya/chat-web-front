import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMessages } from "../redux/messageSlice";

const useGetRealtimeMessage = () => {
  const dispatch = useDispatch();
  const socket = useSelector((state) => state.socket.socket);
  const selectedUser = useSelector((state) => state.user.selectedUser);

  useEffect(() => {
    if (!socket || !selectedUser) return;

    const handleNewMessage = (message) => {
      const isCurrentChat =
        message.senderId === selectedUser._id || message.receiverId === selectedUser._id;

      if (isCurrentChat) {
        dispatch(fetchMessages(selectedUser._id));
      }
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, dispatch, selectedUser]);
};

export default useGetRealtimeMessage;
