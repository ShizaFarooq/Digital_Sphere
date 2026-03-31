
import React from 'react';

export default function MessageBox({ count, onMessage }) {
  return (
    <div style={{ marginTop: '1rem' }}>
      <p>You clicked {count} times.</p>
      <button onClick={() => onMessage("Hello from child!")}>Send Message to Parent</button>
    </div>
  );
}
