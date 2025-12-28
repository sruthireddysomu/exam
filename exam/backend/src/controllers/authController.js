const User = require("../models/User");
/* SIGNUP */
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("Request Body:", req.body); // 👈 debug log

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User exists" });
    }

    const user = new User({ name, email, password });
    await user.save();

    res.json({ message: "Signup successful" });
  } catch (error) {
    console.error("Signup Error:", error); // 👈 SHOW REAL ERROR
    res.status(500).json({ message: error.message });
  }
};


/* LOGIN */
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });
  res.json({ message: "Login successful", email });
};

/* LOGOUT */
exports.logout = async (req, res) => {
  res.json({ message: "Logout successful" });
};

/* CHANGE PASSWORD */
exports.changePassword = async (req, res) => {
  const { email, password } = req.body;
  await User.updateOne({ email }, { password });
  res.json({ message: "Password changed" });
};


exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", user });
};

exports.logout = (req, res) => {
  res.json({ message: "Logged out successfully" });
};

exports.changePassword = async (req, res) => {
  const { email, newPassword } = req.body;

  await User.updateOne({ email }, { password: newPassword });
  res.json({ message: "Password changed successfully" });
};
