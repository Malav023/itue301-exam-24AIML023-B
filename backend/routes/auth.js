const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');

const publicUser = (c) => ({ id: c._id, name: c.name, email: c.email, phone: c.phone, role: c.role });

router.post('/register', async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ success: false, message: 'password must be at least 6 characters' });
  // role is never read from the body: always 'customer'
  const customer = await Customer.create({ name, email, phone, password: await bcrypt.hash(password, 10), role: 'customer' });
  res.status(201).json({ success: true, customer: publicUser(customer) });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const customer = typeof email === 'string' && typeof password === 'string'
    ? await Customer.findOne({ email: email.toLowerCase() }).select('+password') : null;
  if (!customer || !(await bcrypt.compare(password, customer.password)))
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  const token = jwt.sign({ id: customer._id, role: customer.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ success: true, token, customer: publicUser(customer) });
});

module.exports = router;
