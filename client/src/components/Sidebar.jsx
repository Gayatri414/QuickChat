import React, { useContext, useState, useEffect } from "react";
import assets from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ChatContext } from "../context/ChatContext";

const Sidebar = () => {
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages
  } = useContext(ChatContext);

  const { logout, onlineUsers } = useContext(AuthContext);
  const [input, setInput] = useState("");

  const navigate = useNavigate();

  const filteredUsers = input
    ? users.filter(user =>
        user.fullName.toLowerCase().includes(input.toLowerCase())
      )
    : users;

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div
      className={`bg-[#8185B2]/10 h-full p-5 rounded-r-xl overflow-y-scroll
      text-white ${selectedUser ? "max-md:hidden" : ""}`}
    >
      {/* Header */}
      <div className="pb-5">
        <div className="flex justify-between items-center">
          <img src={assets.logo} alt="logo" className="max-w-40" />

          {/* Menu */}
          <div className="relative py-2 group">
            <img
              src={assets.menu_icon}
              alt="Menu"
              className="max-h-5 cursor-pointer"
            />

            <div className="absolute top-full right-0 z-20 w-32 p-3 rounded-md 
              bg-[#282142] border border-gray-600 hidden group-hover:block"
            >
              <button
                onClick={() => navigate("/profile")}
                className="block w-full text-left text-sm hover:text-violet-400"
              >
                Edit Profile
              </button>

              <hr className="my-2 border-gray-500" />

              <button
                onClick={logout}
                className="block w-full text-left text-sm text-red-400"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-[#282142] rounded-full flex items-center gap-2 py-3 px-4 mt-5">
          <img src={assets.search_icon} alt="Search" className="w-3" />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            className="bg-transparent outline-none text-xs flex-1 text-white"
            placeholder="Search User"
          />
        </div>
      </div>

      {/* User List */}
      <div className="flex flex-col">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            onClick={() => {
              setSelectedUser(user);
              setUnseenMessages(prev => ({
                ...prev,
                [user._id]: 0
              }));
            }}
            className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer
              ${selectedUser?._id === user._id ? "bg-[#282142]/50" : ""}`}
          >
            <img
              src={user.profilePic || assets.avatar_icon}
              alt="User"
              className="w-[35px] rounded-full"
            />

            <div className="flex flex-col">
              <p>{user.fullName}</p>
              {onlineUsers.includes(user._id)
                ? <span className="text-green-400 text-xs">Online</span>
                : <span className="text-neutral-400 text-xs">Offline</span>}
            </div>

            {unseenMessages?.[user._id] > 0 && (
              <p className="absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center
                rounded-full bg-violet-500/50">
                {unseenMessages[user._id]}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
