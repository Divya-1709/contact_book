const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

mongoose.connect('mongodb://localhost:27017/contactbook', { useNewUrlParser: true, useUnifiedTopology: true });

const contactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  image: String
});
const Contact = mongoose.model('Contact', contactSchema);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

app.post('/contacts', upload.single('image'), async (req, res) => {
  try {
    const { name, phone, email, address } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';
    const contact = new Contact({ name, phone, email, address, image });
    await contact.save();
    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/contacts/:id', async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: 'Contact deleted' });
});

app.put('/contacts/:id', upload.single('image'), async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  contact.name = req.body.name;
  contact.phone = req.body.phone;
  contact.email = req.body.email;
  contact.address = req.body.address;
  if (req.file) contact.image = `/uploads/${req.file.filename}`;
  await contact.save();
  res.json(contact);
});

app.listen(5000, () => console.log('Server running on port 5000'));
