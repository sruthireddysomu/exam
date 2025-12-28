import { useState } from "react";
import axios from "axios";

const ChangePassword = () => {
  const [formData, setFormData] = useState({ oldPassword: "", newPassword: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/change-password", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Password changed successfully!");
    } catch (error) {
      alert(error.response.data.message || "Failed to change password");
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl">Change Password</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="oldPassword" type="password" placeholder="Old Password" onChange={handleChange} className="border p-2 w-80" required />
        <input name="newPassword" type="password" placeholder="New Password" onChange={handleChange} className="border p-2 w-80" required />
        <button type="submit" className="bg-blue-500 text-white p-2 w-80">Update Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;
