// import './App.css';
// import { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { io } from 'socket.io-client';
// import Routerapp from "./router/Routerapp.js"
// import Navbar from "../src/components/navbar/Navbar.js"
// import { setSocket } from './redux/socketSlice.js';
// import { setOnlineUsers } from './redux/userSlice.js';
// function App() {
//   const dispatch = useDispatch();
//     const authUser = useSelector((state) => state.user.authUser);
//     const socket = useSelector((state)=>state.user.socket);
//    useEffect(()=>{
//     if(authUser){
//       const socket = io("http://localhost:6060",{
//         quesry : {
//           userId : authUser._id
//         }
//       })
//       dispatch(setSocket(socket));
//       socket.on("getOnlineUsers",(onlineUsers)=>{
//         dispatch(setOnlineUsers(onlineUsers))
//       })
//       return ()=> socket.close();
//     }else{
//       if(socket){
//         socket.close();
//         dispatch(setSocket(null));
//       }
//     }
//    },[authUser])
//   return (
//     <div className="App">
//       <Navbar />
//       <Routerapp />
//     </div>
//   );
// }
// export default App;




import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { io } from 'socket.io-client';
import Routerapp from "./router/Routerapp.js"
import Navbar from "../src/components/navbar/Navbar.js"
import { setSocket } from './redux/socketSlice.js';
import { setOnlineUsers } from './redux/userSlice.js';

function App() {
  const dispatch = useDispatch();
  const authUser = useSelector((state) => state.user.authUser);
  const socket = useSelector((state) => state.socket.socket); // ✅ fix if socket is in socketSlice

  useEffect(() => {
    if (authUser) {
      // const socket = io("http://localhost:6060", {
        const socket = io("https://chat-app-6z87.onrender.com", {
        query: {
          userId: authUser._id // ✅ correct spelling
        }
      });

      dispatch(setSocket(socket));

      socket.on("getOnlineUsers", (onlineUsers) => {
        console.log("Online users received:", onlineUsers); // ✅ helpful debug
        dispatch(setOnlineUsers(onlineUsers));
      });

      return () => socket.close();
    } else {
      if (socket) {
        socket.close();
        dispatch(setSocket(null));
      }
    }
  }, [authUser]);

  return (
    <div className="App">
      <Navbar />
      <Routerapp />
    </div>
  );
}

export default App;
