import React, { useEffect, useState } from "react";
import axios from "axios";

const EventsForm = () => {

  const [form, setForm] = useState({
    title: "",
    description: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    location: ""
  });

  const token = localStorage.getItem("token");



  // Handle input change
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  // Create event
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/events",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Event Created");

      setForm({
        title: "",
        description: "",
        eventDate: "",
        startTime: "",
        endTime: "",
        location: ""
      });

    //   fetchEvents();

    } catch (error) {
      console.error("Error creating event", error);
    }
  };


  return (

    <div style={{ padding: "40px" }}>

      <h1>Event Management</h1>

      {/* Event Form */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Event Description"
          value={form.description}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="date"
          name="eventDate"
          value={form.eventDate}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={form.location}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Create Event</button>

      </form>

      <hr />

    
    </div>

  );

};

export default EventsForm