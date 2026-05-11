import React from 'react'
import Card from './Card.jsx'
import './Card.css'
import apple from '../public/apple.png';
import logitech from '../public/download.jpg';
import petronics from '../public/download2.jpg';

function App() {

  return (
    <div className='cont'>
      <Card 
        title="Logitech G502 "
        description="8000 DPI"
        priceOld={15600}
        priceNew={9999}
        imgSrc={logitech} 
      />
      <Card 
        title="Apple (2nd Gen)"
        description="The Apple Pencil (2nd Generation)"
        priceOld={15600}
        priceNew={9999}
        imgSrc={apple} 
      />
      <Card 
        title="Petronics Keyboard"
        description="Mechanical Gaming Keyboard"
        priceOld={4999}
        priceNew={2999}
        imgSrc={petronics} 
      />
      <Card 
        title="Petronics mouse"
        description="Mechanical Gaming Mouse"
        priceOld={4999}
        priceNew={2999}
        imgSrc={logitech} 
      />
    </div>
  )
}

export default App
