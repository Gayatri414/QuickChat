import { createContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

export const AuthContext = createContext(null);

// backend url
const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authUser, setAuthUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);

  /* =========================
     SOCKET CONNECTION
  ========================= */
  const connectSocket = (user) => {
    if (!user || socket?.connected) return;

    const newSocket = io(backendUrl, {
      query: {
        userId: user._id, // ✅ MUST be _id
      },
    });

    newSocket.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    setSocket(newSocket);
  };

  /* =========================
     CHECK AUTH (ON REFRESH)
  ========================= */
  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/auth/check");

      if (data.success) {
        setAuthUser(data.user);
        connectSocket(data.user);
      }
    } catch (error) {
      // 🚫 401 is NORMAL when not logged in
      if (error.response?.status !== 401) {
        toast.error("Something went wrong");
      }
    }
  };

  /* =========================
     LOGIN / SIGNUP
  ========================= */
  const login = async (route, credentials) => {
    try {
      const { data } = await axios.post(
        `/api/auth/${route}`,
        credentials
      );

      if (!data.success) {
        toast.error(data.message);
        return false;
      }

      // save token
      localStorage.setItem("token", data.token);
      setToken(data.token);
      axios.defaults.headers.common["token"] = data.token;

      // save user
      setAuthUser(data.userData);
      connectSocket(data.userData);

      toast.success(data.message);
      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Authentication failed"
      );
      return false;
    }
  };

  /* =========================
     LOGOUT
  ========================= */
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    setOnlineUsers([]);

    axios.defaults.headers.common["token"] = null;

    socket?.disconnect();
    setSocket(null);

    toast.success("Logged out successfully");
  };

  /* =========================
     RUN AUTH CHECK
  ========================= */
  useEffect(() => {
    if (!token) return;

    axios.defaults.headers.common["token"] = token;
    checkAuth();
  }, [token]); // ✅ token dependency is CRITICAL

  return (
    <AuthContext.Provider
      value={{
        authUser,
        onlineUsers,
        socket,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
