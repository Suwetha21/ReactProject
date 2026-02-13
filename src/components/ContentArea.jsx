import React, { useState, useEffect } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { fetchSampleData } from "../services/DataService";

export default function ContentArea() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSampleData().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Dashboard Data
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        users.map((user, index) => (
          <Typography key={index}>{user}</Typography>
        ))
      )}
    </Box>
  );
}
