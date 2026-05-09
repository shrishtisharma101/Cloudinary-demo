import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  // Fetch User Profile
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:8000/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Upload Profile Image
  

const handleUpload = async () => {

  if (!image) {

    Swal.fire({
      title: "Oops!",
      text: "Please select an image",
      icon: "warning",
      background: "#1e293b",
      color: "#fff",
      confirmButtonColor: "#8b5cf6",
      backdrop: `
        rgba(0,0,0,0.7)
        blur(6px)
      `
    });

    return;
  }

  try {

    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("profilePic", image);

    await axios.post(
      "http://localhost:8000/api/auth/upload-profile",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // Success Alert
    Swal.fire({
      title: "Success 🎉",
      text: "Profile Picture Uploaded Successfully",
      icon: "success",
      background: "#0f172a",
      color: "#fff",
      confirmButtonColor: "#7c3aed",
      backdrop: `
        rgba(0,0,0,0.7)
        blur(8px)
      `,
      timer: 2500,
      showConfirmButton: false
    });

    fetchProfile();

  } catch (error) {

    console.log(error);

    // Error Alert
    Swal.fire({
      title: "Upload Failed ❌",
      text: "Something went wrong",
      icon: "error",
      background: "#1e1b4b",
      color: "#fff",
      confirmButtonColor: "#ef4444",
      backdrop: `
        rgba(0,0,0,0.7)
        blur(8px)
      `
    });

  }

};

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center px-4 py-10">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-8 w-full max-w-md text-white">

        {/* Profile Image */}
        <div className="flex flex-col items-center">

         <img
  src={
    user?.profilePic
      ? user.profilePic
      : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  }
  alt="Profile"
  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
/>

          <h2 className="text-3xl font-bold mt-4">
            {user?.name}
          </h2>

          <p className="text-gray-300">
            {user?.email}
          </p>

        </div>

        {/* User Info */}
        {user ? (
          <div className="space-y-4 mt-8">

            <div className="bg-white/10 p-4 rounded-xl">
              <p className="text-sm text-gray-300">Mobile</p>
              <h3 className="text-lg">{user.mobile}</h3>
            </div>

            <div className="bg-white/10 p-4 rounded-xl">
              <p className="text-sm text-gray-300">Gender</p>
              <h3 className="text-lg">{user.gender}</h3>
            </div>

          </div>
        ) : (
          <div className="text-center text-white/70 mt-6">
            Loading profile...
          </div>
        )}

        {/* Upload Image */}
        <div className="mt-6">

          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full bg-white/10 p-3 rounded-xl text-white"
          />

          <button
            onClick={handleUpload}
            className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Upload Profile Picture
          </button>

        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="w-full mt-6 bg-gradient-to-r from-red-500 to-pink-500 py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default Profile;