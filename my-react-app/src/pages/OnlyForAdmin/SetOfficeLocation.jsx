import React, { useState, useEffect } from "react";
import axios from "axios";

const SetOfficeLocation = () => {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [formData, setFormData] = useState({
    name: "",
    orgCode: "",
    address: "",
    city: "",
    district: "",
    state: "",
    country: "",
    postalCode: "",
    latitude: "",
    longitude: "",
    radius: 200
  });

  useEffect(() => {
    fetchOrgData();
  }, []);

  const fetchOrgData = async () => {
    try {

      const profileUrl =
        role === "admin"
          ? "http://localhost:5000/admin/profile"
          : "http://localhost:5000/employee/profile";

      const profileRes = await axios.get(profileUrl, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const user = profileRes.data;

      const orgRes = await axios.get(
        `http://localhost:5000/organization/${user.orgId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const org = orgRes.data;

      setFormData({
        name: org.name || "",
        orgCode: org.orgCode || "",
        address: org.officeLocation?.address?.fullAddress || "",
        city: org.officeLocation?.address?.city || "",
        district: org.officeLocation?.address?.district || "",
        state: org.officeLocation?.address?.state || "",
        country: org.officeLocation?.address?.country || "",
        postalCode: org.officeLocation?.address?.postalCode || "",
        latitude: org.officeLocation?.latitude || "",
        longitude: org.officeLocation?.longitude || "",
        radius: org.officeLocation?.radius || 200
      });

    } catch (error) {
      console.error("Error loading org data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const getCurrentLocation = () => {

    navigator.geolocation.getCurrentPosition(
      async (position) => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        try {

          const res = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
          );

          const data = res.data.address || {};

          setFormData((prev) => ({
            ...prev,
            latitude: lat,
            longitude: lng,
            city: data.city || data.town || data.village || "",
            district: data.county || "",
            state: data.state || "",
            country: data.country || "",
            postalCode: data.postcode || "",
            address: res.data.display_name || ""
          }));

        } catch (err) {
          alert("Failed to fetch address");
        }

      },
      () => {
        alert("Location permission denied");
      }
    );
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:5000/organization/${formData.orgCode}/location`,
        {
          officeLocation: {
            latitude: formData.latitude,
            longitude: formData.longitude,
            radius: formData.radius
          },
          address: {
            address: formData.address,
            city: formData.city,
            district: formData.district,
            state: formData.state,
            country: formData.country,
            postalCode: formData.postalCode
          }
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Office Location Updated Successfully");

    } catch (error) {
      console.error(error);
      alert("Error saving location");
    }
  };

  return (
    <div className="container mt-4">

      {/* BUTTON TO OPEN MODAL */}
      <button
        className="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#officeLocationModal"
      >
        Set Office Location
      </button>

      {/* MODAL */}
      <div
        className="modal fade"
        id="officeLocationModal"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Set Office Location</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <button
                className="btn btn-secondary mb-3"
                onClick={getCurrentLocation}
              >
                Get Current Location
              </button>

              <form onSubmit={handleSubmit}>

                <label>Organization Name</label>
                <input
                  type="text"
                  className="form-control mb-2"
                  value={formData.name}
                  readOnly
                />

                <label>Organization Code</label>
                <input
                  type="text"
                  className="form-control mb-2"
                  value={formData.orgCode}
                  readOnly
                />

                <input
                  type="text"
                  name="address"
                  placeholder="Full Address"
                  className="form-control mb-2"
                  value={formData.address}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  className="form-control mb-2"
                  value={formData.city}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="district"
                  placeholder="District"
                  className="form-control mb-2"
                  value={formData.district}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  className="form-control mb-2"
                  value={formData.state}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  className="form-control mb-2"
                  value={formData.country}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Code"
                  className="form-control mb-2"
                  value={formData.postalCode}
                  onChange={handleChange}
                />

                <input
                  type="number"
                  className="form-control mb-2"
                  value={formData.latitude}
                  readOnly
                />

                <input
                  type="number"
                  className="form-control mb-2"
                  value={formData.longitude}
                  readOnly
                />

                <input
                  type="number"
                  name="radius"
                  className="form-control mb-2"
                  value={formData.radius}
                  onChange={handleChange}
                />

                <button className="btn btn-primary w-100">
                  Save Office Location
                </button>

              </form>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default SetOfficeLocation;