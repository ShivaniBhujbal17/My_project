import React, { useEffect, useState } from "react";
import axios from "axios";

const HolidaysForm = () => {
    
      const [form, setForm] = useState({
        title: "",
        date: "",
        type: "company",
        description: "",
      });

  // token from login
  const token = localStorage.getItem("token");

      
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
      
            // fetchHolidays();
      
          } catch (error) {
            console.error("Error adding holiday", error);
          }
        };
      
  return (
    <div>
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

      </form>
    </div>
  )
}

export default HolidaysForm
