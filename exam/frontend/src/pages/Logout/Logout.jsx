import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/logout", {}, { withCredentials: true });
      alert("Logout successful!");
      navigate("/login");
    } catch (error) {
      alert(error.response.data.message || "Logout failed");
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl">Welcome to Dashboard</h2>
      <div className="flex flex-col items-center space-y-4 mt-4">
        <button onClick={() => navigate("/submit-feedback")} className="bg-green-500 text-white p-2 w-60">Submit Feedback</button>
        <button onClick={() => navigate("/all-feedback")} className="bg-blue-500 text-white p-2 w-60">View All Feedback</button>
        <button onClick={handleLogout} className="bg-red-500 text-white p-2 w-60">Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
