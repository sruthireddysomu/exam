import Signup from "./pages/Signup/Signup";
import Login from "./pages/login/Login";
import Dashboard from "./pages/dashboard/Dashboard";

export default function App() {
  return (
    <div>
      <h1>Travel Itinerary Planner</h1>

      <Signup />
      <Login />
      <Dashboard />
    </div>
  );
}
