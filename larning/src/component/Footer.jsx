import React from 'react'

const Footer = () => {
     const myDivStyle = {
    backgroundColor: 'lightblue',
    color: 'darkblue',
   
    padding: '20px',
    fontSize: '16px', // or fontSize: 16
    border: '1px solid darkblue'
  };
  return (
    <div className='footer'>
      <h1 style={myDivStyle}>Footer</h1>
    </div>
  )
}

export default Footer
