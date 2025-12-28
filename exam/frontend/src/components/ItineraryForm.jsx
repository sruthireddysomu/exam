import { useState } from "react";
import axios from "axios";

export default function ItineraryForm({ refresh }) {
  const [data, setData] = useState({
    destination: "",
    activities: "",
    schedule: "",
    tripDetails: ""
  });

  const addItinerary = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/itineraries",
        {
          destination: data.destination,
          activities: data.activities.split(","), // convert string to array
          schedule: data.schedule,
          tripDetails: data.tripDetails
        }
      );

      alert("Itinerary added");
      refresh();
    } catch {
      alert("Error adding itinerary");
    }
  };

  return (
    <div>
      <h3>Add Itinerary</h3>

      <input
        placeholder="Destination"
        onChange={(e) =>
          setData({ ...data, destination: e.target.value })
        }
      />

      <input
        placeholder="Activities (comma separated)"
        onChange={(e) =>
          setData({ ...data, activities: e.target.value })
        }
      />

      <input
        placeholder="Schedule (e.g. 3 Days)"
        onChange={(e) =>
          setData({ ...data, schedule: e.target.value })
        }
      />

      <input
        placeholder="Trip Details"
        onChange={(e) =>
          setData({ ...data, tripDetails: e.target.value })
        }
      />

      <button onClick={addItinerary}>Add</button>
    </div>
  );
}
