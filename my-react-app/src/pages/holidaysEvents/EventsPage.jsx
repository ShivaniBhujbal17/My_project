import React, { useEffect, useState } from "react";
import axios from "axios";

const EventsPage = () => {

  const [events, setEvents] = useState([]);

 

  const token = localStorage.getItem("token");

  // Fetch events
  const fetchEvents = async () => {
    try {

      const res = await axios.get("http://localhost:5000/events", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setEvents(res.data);

    } catch (error) {
      console.error("Error fetching events", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (

    <div style={{ padding: "40px" }}>

      <h1>Event Management</h1>
      {/* Event List */}
      <h2>Event List</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Start</th>
            <th>End</th>
            <th>Location</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>

          {events.map((event) => (

            <tr key={event._id}>

              <td>{event.title}</td>

              <td>
                {new Date(event.eventDate).toLocaleDateString()}
              </td>

              <td>{event.startTime}</td>

              <td>{event.endTime}</td>

              <td>{event.location}</td>

              <td>{event.description}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

};

export default EventsPage;