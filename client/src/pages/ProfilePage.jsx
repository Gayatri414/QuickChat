import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import assets from "../assets/assets";
import { AuthContext } from "../context/AuthContext.jsx";

const ProfilePage = () => {
  const { authUser, updateProfile, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [status, setStatus] = useState("");
  const [location, setLocation] = useState("");
  const [selectedImg, setSelectedImg] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Populate data from logged-in user
  useEffect(() => {
    if (authUser) {
      setFullName(authUser.fullName || "");
      setEmail(authUser.email || "");
      setBio(authUser.bio || "");
      setStatus(authUser.status || "Available");
      setLocation(authUser.location || "India");
    }
  }, [authUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedImg) {
      await updateProfile({ fullName, bio, status, location });
      setIsEditing(false);
      navigate("/");
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(selectedImg);
    reader.onload = async () => {
      await updateProfile({
        profilePic: reader.result,
        fullName,
        bio,
        status,
        location,
      });
      setIsEditing(false);
      navigate("/");
    };
  };

  if (!authUser) return null;

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center backdrop-blur-2xl px-4">
      <div className="w-full max-w-2xl border-2 border-gray-600 bg-white/10 text-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-6">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-gray-600 pb-4">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              {authUser.profilePic ? (
                <img
                  src={authUser.profilePic}
                  alt="Profile"
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-2xl font-semibold">
                  {fullName?.[0] || "U"}
                </div>
              )}

              {isEditing && (
                <label className="absolute -bottom-1 -right-1 text-xs px-2 py-1 rounded-full bg-black/70 border border-gray-500 cursor-pointer">
                  Edit
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => setSelectedImg(e.target.files[0])}
                  />
                </label>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-semibold">{fullName}</h2>
              <p className="text-sm text-gray-300">{email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-medium"
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                disabled={!isEditing}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-2 rounded-md bg-transparent border border-gray-600 focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Email
              </label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full p-2 rounded-md bg-transparent border border-gray-600 opacity-60"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Status
              </label>
              <input
                type="text"
                value={status}
                disabled={!isEditing}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-2 rounded-md bg-transparent border border-gray-600 focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-300">
                Location
              </label>
              <input
                type="text"
                value={location}
                disabled={!isEditing}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-2 rounded-md bg-transparent border border-gray-600 focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">Bio</label>
            <textarea
              rows={3}
              value={bio}
              disabled={!isEditing}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-2 rounded-md bg-transparent border border-gray-600 focus:ring-2 focus:ring-indigo-500 resize-none disabled:opacity-60"
            />
          </div>

          {isEditing && (
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-sm font-medium"
              >
                Save Changes
              </button>
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-700 text-sm text-gray-300">
          <span>Member since 2024</span>
          <button
            type="button"
            onClick={logout}
            className="hover:text-red-400"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
