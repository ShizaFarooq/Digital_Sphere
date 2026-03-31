import React from 'react';

export default function Notification({ message }) {
  if (!message) return null;
  return (
    <div style={{ padding: '1rem', backgroundColor: '#ffeb3b', marginBottom: '1rem' }}>
      {message}
    </div>
  );
}
