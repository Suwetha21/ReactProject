import { useState, useEffect } from "react";
import {
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";

import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../services/userService";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

 
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      showSnackbar(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

 
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpen = () => {
    setEditingUser(null);
    setFormData({ name: "", email: "" });
    setErrors({});
    setOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
    setErrors({});
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const validate = () => {
    let temp = {};

    if (!formData.name) temp.name = "Name is required";

    if (!formData.email) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      temp.email = "Invalid email format";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };


  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (editingUser) {
        await updateUser(editingUser.id, formData);

        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingUser.id ? { ...u, ...formData } : u
          )
        );

        showSnackbar("User updated successfully");
      } else {
        const newUser = await addUser(formData);

        setUsers((prev) => [
          ...prev,
          { id: newUser.id || Date.now(), ...formData },
        ]);

        showSnackbar("User added successfully");
      }

      setFormData({ name: "", email: "" });
      setOpen(false);
    } catch (error) {
      showSnackbar(error.message, "error");
    }
  };


  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showSnackbar("User deleted successfully");
    } catch (error) {
      showSnackbar(error.message, "error");
    }
  };

  return (
    <>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Users
      </Typography>

      <Button variant="contained" onClick={handleOpen} sx={{ mb: 2 }}>
        Add User
      </Button>

      {loading ? (
        <CircularProgress />
      ) : users.length === 0 ? (
        <Typography>No Users Found</Typography>
      ) : (
        users.map((user) => (
          <Box
            key={user.id}
            sx={{
              mb: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography>
              {user.name} - {user.email}
            </Typography>

            <Box>
              <Button size="small" onClick={() => handleEdit(user)}>
                Edit
              </Button>
              <Button
                size="small"
                color="error"
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </Button>
            </Box>
          </Box>
        ))
      )}

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          {editingUser ? "Edit User" : "Add User"}
        </DialogTitle>

        <DialogContent>
          <TextField
            margin="dense"
            label="Name"
            name="name"
            fullWidth
            value={formData.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
          />

          <TextField
            margin="dense"
            label="Email"
            name="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
