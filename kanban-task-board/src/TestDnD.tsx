import React from 'react';

const TestDnD = () => {
  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text", "simple-drag");
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("text");
    alert("Dropped: " + data); // 🔔 ska triggas
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // ⛔ krävs
  };

  return (
    <div style={{ display: 'flex', gap: '2rem', padding: '2rem' }}>
      <div
        draggable
        onDragStart={onDragStart}
        style={{
          width: 100,
          height: 100,
          backgroundColor: 'lightblue',
          textAlign: 'center',
          lineHeight: '100px',
          cursor: 'grab',
        }}
      >
        Dra mig
      </div>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        style={{
          width: 150,
          height: 150,
          backgroundColor: '#ccc',
          textAlign: 'center',
          lineHeight: '150px',
        }}
      >
        Släpp här
      </div>
    </div>
  );
};

export default TestDnD;
