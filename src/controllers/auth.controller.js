const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  try {
    const { name, email, password, mobile, dob, city } = req.body;

    const exists = await User.findOne({
      $or: [{ email }, { mobile }]
    });

    if (exists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      dob,
      city
    });

    res.status(201).json({ message: 'User registered' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
