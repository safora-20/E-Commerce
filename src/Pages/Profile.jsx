import { useEffect, useState } from "react";
import { HeaderMainApp } from "../components/Header";

const Profile = () => {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [profilePicture, setProfilePicture] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("name");
    const savedEmail = localStorage.getItem("user");
    const savedProfile = localStorage.getItem("profilePicture");

    setUserName(savedName || "");
    setUserEmail(savedEmail || "");
    setProfilePicture(savedProfile || "");
  }, []);

  return (
    <div className="min-h-screen bg-[#111111] text-white px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <HeaderMainApp />

        <div className="flex justify-center mt-10">
          <div className="w-full max-w-md bg-[#1C1C1C] border border-[#B08D45] rounded-2xl shadow-2xl p-8">
            <div className="flex flex-col items-center">
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt="User profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#D4AF65] mb-5"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center mb-5">
                  <span className="text-gray-500 text-5xl">👤</span>
                </div>
              )}

              <h2 className="text-2xl font-bold text-[#D4AF65] text-center">
                Your Profile Information
              </h2>

              <p className="text-gray-300 mt-4">Name: {userName}</p>

              <p className="text-gray-400 mt-2 break-all">Email: {userEmail}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
