import React, { useState, useEffect } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

export default function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
  });

  const [loading, setLoading] = useState(true);

  // Simulate API data loading
  useEffect(() => {
    setTimeout(() => {
      setFormData({
        name: "Suwetha",
        email: "suwetha@example.com",
        phone: "9876543210",
        dob: "2003-06-21",
      });
      setLoading(false);
    }, 1500);
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = () => {
    console.log(formData);
    alert("Form Submitted Successfully!");
  };

  if (loading) return <Typography sx={{ p: 3 }}>Loading...</Typography>;

  return (
    <Box sx={{ p: 4, maxWidth: 500 }}>
      <Typography variant="h5">User Registration Form</Typography>

      <TextField
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />

      <TextField
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />

      <TextField
        label="Phone Number"
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />

      <TextField
        label="Date of Birth"
        name="dob"
        type="date"
        value={formData.dob}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
        InputLabelProps={{
          shrink: true,
        }}
      />

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={handleSubmit}
      >
        Submit
      </Button>
    </Box>
  );
}
