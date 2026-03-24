import React, { useEffect, useState } from "react";
import axios from "axios";

const HolidaysPage = () => {

  const [holidays, setHolidays] = useState([]);

  const [form, setForm] = useState({
    title: "",
    date: "",
    type: "company",
    description: "",
  });

  // token from login
  const token = localStorage.getItem("token");

  // fetch holidays
  const fetchHolidays = async () => {
    try {

      const res = await axios.get("http://localhost:5000/holidays", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setHolidays(res.data);

    } catch (error) {
      console.error("Error fetching holidays", error);
    }
  };

  // handle input change
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  // add holiday
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/holidays",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Holiday Added");

      setForm({
        title: "",
        date: "",
        type: "company",
        description: "",
      });

      fetchHolidays();

    } catch (error) {
      console.error("Error adding holiday", error);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  return (
    <div style={{ padding: "40px" }}>

      <h1>Holiday Management</h1>

      {/* Add Holiday Form */}
{/* 
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Holiday Name"
          value={form.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option value="company">Company</option>
          <option value="public">Public</option>
          <option value="optional">Optional</option>
        </select>

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Add Holiday</button>

      </form> */}

      <hr />

      {/* Holiday List */}

      <h2>Holiday List</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Holiday</th>
            <th>Date</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>

          {holidays.map((holiday) => (

            <tr key={holiday._id}>
              <td>{holiday.title}</td>
              <td>{new Date(holiday.date).toLocaleDateString()}</td>
              <td>{holiday.type}</td>
              <td>{holiday.description}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default HolidaysPage;