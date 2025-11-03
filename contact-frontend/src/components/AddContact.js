import React, { useState } from 'react';
import axios from 'axios';

export default function AddContact({ onAdded }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = e => setImageFile(e.target.files[0]);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (imageFile) data.append('image', imageFile);
      const res = await axios.post('http://localhost:5000/contacts', data);
      setForm({ name: '', phone: '', email: '', address: '' });
      setImageFile(null);
      if (onAdded) onAdded(res.data);
    } catch (err) {
      alert('Add failed: ' + (err.response?.data?.message ?? err.message));
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add'}</button>
    </form>
  );
}
