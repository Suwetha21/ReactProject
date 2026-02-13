import api from "./api";
// GET USERS
export const getUsers = async () => {
  try {
    const response = await api.get("/users");
    return response.data.slice(0, 10);
  } catch (error) {
    throw new Error("Failed to fetch users");
  }
};

export const addUser = async (user) => {
  try {
    const response = await api.post("/users", user);
    return response.data;
  } catch (error) {
    throw new Error("Failed to add user");
  }
};


export const updateUser = async (id, user) => {
  try {
    const response = await api.put(`/users/${id}`, user);
    return response.data;
  } catch (error) {
    throw new Error("Failed to update user");
  }
};

// DELETE USER
export const deleteUser = async (id) => {
  try {
    await api.delete(`/users/${id}`);
  } catch (error) {
    throw new Error("Failed to delete user");
  }
};
