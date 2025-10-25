const users = [
  { id: 1, name: "user1", email: "user1@gmail.com", password: "12345" },
  { id: 2, name: "user2", email: "user2@gmail.com", password: "67890" },
];

export const getAllUsers = async () => {
  try {
    return users;
  } catch (error) {
    console.error("Failed to fetch users: " + error.message);
  }
};

export const loginUser = async (email, password) => {
  try {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user)return res.status(500).json({message:"user not found"})
    return { message: "Login successful", user };
  } catch (error) {
   console.error(" Login Error :", error.message);
  }
};
