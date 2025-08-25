import React, { useState } from 'react';

function App() {
  const [colors, setColors] = useState([]);

  const generateRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  };

  const generatePalette = () => {
    const newColors = [];
    for (let i = 0; i < 5; i++) { 
      newColors.push(generateRandomColor());
    }
    setColors(newColors);
  };

  // const copyColorToClipboard = (color) => {
  //   navigator.clipboard.writeText(color);
  //   alert(`Copied ${color} to clipboard!`);
  // };

  return (
      <div style={{ backgroundColor: "lightblue", height: "100vh",width: "100%"}}> 
    <div>
      <div style={{ backgroundColor:'gray'}}></div>
      <div style={{display:'flex', justifyContent:'center',alignItems:'center' }}>
            <h1>Color Palette Generator</h1>
      </div>
  
      
      <div style={{display:'flex', marginTop: '30px', justifyContent:'center',alignItems:'center'}}>
        <button onClick={generatePalette}>Generate New Palette</button>
      </div>
      <div style={{ display: 'flex', marginTop: '100px',justifyContent:'center',alignItems:'center' }}>
        {colors.map((color, index) => (
          <div
            key={index}
            style={{
              backgroundColor: color,
              display:'flex',
              alignItems:'center',
              justifyItems:'center',
              width: '100px',
              height: '100px',
              margin: '5px',
              cursor: 'pointer',
             
            }}
            onClick={() => copyColorToClipboard(color)}
          >
            <p style={{ color: 'white', textShadow: '1px 1px 2px black', padding: '5px' }}>{color}</p>
          </div>

        ))}
      </div>
    </div>
    </div>
  );
}

export default App;