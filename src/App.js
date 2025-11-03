import React, { useState } from 'react';
import './App.css';

function App() {
  const [count,setCount]=useState(0);
  return (
    <div 
    style={{
      textAlign:'center',
      backgroundColor:'violet',
      margin:'20px',
      height:'80vh',
      

    }}>
      <h1>Hello, React</h1>
      <p>Simple Counter Example</p>
      <h2>{count}</h2>
      <button onClick={()=> setCount(count+1)}>Increment</button>
      <button onClick={()=> setCount(count-1)}>Decrement</button>
    </div>
  );
}

export default App;
