import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EditContact from './EditContact';

const API = 'http://localhost:5000/contacts';

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  const fetchContacts = async () => {
    try {
      const res = await axios.get(API);
      setContacts(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    fetchContacts();
    const handler = e => setContacts(prev => [e.detail, ...prev]);
    window.addEventListener('contactAdded', handler);
    return () => window.removeEventListener('contactAdded', handler);
  }, []);

  const handleDelete = async id => {
    if (!window.confirm('Delete this contact?')) return;
    try {
      await axios.delete(`${API}/${id}`);
      setContacts(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const startEdit = contact => setEditingContact(contact);

  const finishEdit = updated => {
    setContacts(prev => prev.map(c => (c._id === updated._id ? updated : c)));
    setEditingContact(null);
  };

  return (
    <div>
      <h2>Contacts</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {contacts.map(c => (
          <li key={c._id} className="contact-item">
            {c.image && <img className="contact-image" src={`http://localhost:5000${c.image}`} alt={c.name} />}
            <span className="contact-details"><strong>{c.name}</strong> — {c.phone} — {c.email}</span>
            <span className="contact-actions">
              <button onClick={() => startEdit(c)}>Edit</button>
              <button onClick={() => handleDelete(c._id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>

      {editingContact && (
        <EditContact
          contact={editingContact}
          onFinished={finishEdit}
          onCancel={() => setEditingContact(null)}
        />
      )}
    </div>
  );
}
