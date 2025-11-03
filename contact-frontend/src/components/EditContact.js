import React, { useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/contacts';

export default function EditContact({ contact, onFinished, onCancel }) {
  const [form, setForm] = useState({
    name: contact.name || '',
    phone: contact.phone || '',
    email: contact.email || '',
    address: contact.address || ''
  });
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

      const res = await axios.put(`${API}/${contact._id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (onFinished) onFinished(res.data);
    } catch (err) {
      alert('Update failed: ' + (err.response?.data?.message ?? err.message));
    }
    setLoading(false);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: 10, marginTop: 15, borderRadius: 8, background: '#eee' }}>
      <h4>Edit Contact</h4>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} required style={{ marginRight: 8 }} />
        <input name="phone" value={form.phone} onChange={handleChange} style={{ marginRight: 8 }} />
        <input name="email" value={form.email} onChange={handleChange} style={{ marginRight: 8 }} />
        <input name="address" value={form.address} onChange={handleChange} style={{ marginRight: 8 }} />
        <input type="file" accept="image/*" onChange={handleFileChange} style={{ marginRight: 8 }} />
        <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: 10 }}>Cancel</button>
      </form>
    </div>
  );
}
