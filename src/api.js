const API_URL = "http://localhost:5000/api/todos";

export const todoApi = {
  // Get everything (GET)
  getAll: async () => {
    const res = await fetch(API_URL);
    return res.json();
  },
  // Create a task (POST)
  create: async (task) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ task }),
    });
    return res.json();
  },
  // Update the status od a task (PUT)
  update: async (id, completed) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });
    return res.json();
  },
  // Delete a task (DELETE)
  delete: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    return res.ok;
  },
};
