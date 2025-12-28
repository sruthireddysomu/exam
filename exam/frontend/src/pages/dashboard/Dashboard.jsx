import { useEffect, useState } from "react";
import axios from "axios";
import ItineraryForm from "../../components/ItineraryForm";

export default function Dashboard() {
  const [itineraries, setItineraries] = useState([]);

  const fetchItineraries = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/itineraries"
    );
    setItineraries(res.data);
  };

  const deleteItinerary = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/itineraries/${id}`
    );
    fetchItineraries();
  };

  useEffect(() => {
    fetchItineraries();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <ItineraryForm refresh={fetchItineraries} />

      <ul>
        {itineraries.map((i) => (
          <li key={i._id}>
            {i.destination} - {i.schedule}
            <button onClick={() => deleteItinerary(i._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
