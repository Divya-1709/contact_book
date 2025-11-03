import React from 'react';
import ContactList from './components/ContactList';
import AddContact from './components/AddContact';
import './App.css';

function App() {
  return (
    <div style={{ maxWidth: 650, margin: '36px auto', background: '#f7fbfe', borderRadius: 14, padding: '2rem', boxShadow: '0 3px 24px rgba(25,118,210,.08)' }}>
      <h1>Contact Book</h1>
      <AddContact onAdded={c => window.dispatchEvent(new CustomEvent('contactAdded', { detail: c }))} />
      <ContactList />
    </div>
  );
}

export default App;
