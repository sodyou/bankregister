import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 

const RegistrationForm = () => {
  // Set initial state for all form fields
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    name: '',
    card: '',
    month: '',
    year: '',
    ccv: '',
  });

  // Handle change for all input fields
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  const navigate = useNavigate(); 


  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.address || !formData.city || !formData.state || !formData.zipcode || !formData.name || !formData.card || !formData.month || !formData.year || !formData.ccv) {
      alert("All fields are required!");
      return;
    }
  
    // Log the form data to see it
    console.log("Form data:", formData);
  
    try {
      const response = await axios.post('http://localhost:5030/register', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
  
      if (response.status === 200) {
        console.log('Registration successful:', response.data.message);
        alert('Registration successful!'); // Show success alert
        navigate('/dashboard');
        // Optionally, you can redirect or perform additional actions
      }
    } catch (error) {
      // Error handling for non-2xx status codes
      if (error.response) {
        // The request was made, but the server responded with an error
        console.error('Error:', error.response.data.message);
        alert(error.response.data.message); // Display error message
      } else if (error.request) {
        // The request was made, but no response was received
        console.error('Network error:', error.request);
        alert('Network error. Please try again later.');
      } else {
        // Something went wrong while setting up the request
        console.error('Error setting up request:', error.message);
        alert('An error occurred. Please try again.');
      }
    }
  };
  
  

  return (
    <div className="container mt-5">
      {/* Flexbox container to display both sections side by side */}
      <form onSubmit={handleSubmit} className="d-flex flex-wrap">
        
        {/* Billing Address Section */}
        <div className="col-md-5 me-2">
          <h1>BILLING ADDRESS</h1>
          <div className="mb-3">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              className="form-control"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              className="form-control"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              className="form-control"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex">
            <div className="mb-3 me-3 col-md-5">
              <label htmlFor="state">State</label>
              <input
                type="text"
                id="state"
                className="form-control"
                value={formData.state}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3 col-md-6">
              <label htmlFor="zipcode">Zip Code</label>
              <input
                type="number"
                id="zipcode"
                className="form-control"
                value={formData.zipcode}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Payment Section */}
        <div className="col-md-6 ms-2">
          <h1>PAYMENT</h1>
          <div className="mb-3">
            <label htmlFor="cardAccepted">Card Accepted</label><br />
            {/* Correct path to the Visa logo image */}
            <img
              src="/image/visa-logo-png-2026.png" // Assuming the logo is inside the public/images folder
              alt="Visa Card"
              style={{ width: '300px', height: 'auto' }} // Adjust the size as needed
            />
          </div>

          <div className="mb-3">
            <label htmlFor="name">Name on the Card</label>
            <input
              type="text"
              id="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="card">Credit Card Number</label>
            <input
              type="text"
              id="card"
              className="form-control"
              value={formData.card}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="month">Exp Month</label>
            <input
              type="month"
              id="month"
              className="form-control"
              value={formData.month}
              onChange={handleChange}
            />
          </div>

          {/* Flexbox container for Exp Year and CCV */}
          <div className="d-flex">
            <div className="mb-3 me-3 col-md-6">
              <label htmlFor="year">Exp. Year</label>
              <input
                type="text"
                id="year"
                className="form-control"
                value={formData.year}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3 col-md-6">
              <label htmlFor="ccv">CCV</label>
              <input
                type="number"
                id="ccv"
                className="form-control"
                value={formData.ccv}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
      </form>
        <button type="submit" className="btn btn-primary col-12">
          Submit
        </button>
        <a href="/DashboardPage">
          <button type="button" className="btn btn-success">DashboardPage</button>
        </a>
    </div>
  );
};

export default RegistrationForm;
