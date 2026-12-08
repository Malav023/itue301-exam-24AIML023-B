require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  if (!(await Hub.countDocuments())) {
    await Hub.insertMany([
      { name: 'Ahmedabad Central', city: 'Ahmedabad', pincode: '380001' },
      { name: 'Mumbai Andheri', city: 'Mumbai', pincode: '400053' },
      { name: 'Delhi North', city: 'Delhi', pincode: '110007', isOperational: false },
    ]);
  }
  if (!(await Customer.exists({ email: 'agent@swiftparcel.com' }))) {
    await Customer.create({ name: 'Agent One', email: 'agent@swiftparcel.com', phone: '9000000000',
      password: await bcrypt.hash('agent123', 10), role: 'agent' });
  }
  console.log('Seeded.');
  await mongoose.disconnect();
})();
