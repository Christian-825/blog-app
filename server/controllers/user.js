const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { createAccessToken } = require('../auth');

exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashed });
    const savedUser = await user.save();

    // Convert to object and remove password before sending
    const { password: pwd, ...userWithoutPassword } = savedUser.toObject();

    res.status(201).json({
      message: "User registered successfully",
      newUser: userWithoutPassword
    });
  } catch (err) {
    next(err);
  }
};



exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = createAccessToken(user);
    res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
  } catch (err) {
    next(err);
  }
};
