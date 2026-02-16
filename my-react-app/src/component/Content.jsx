import React, { useState } from 'react'

function Content() {
let [item,setitem]=useState("");

function handilesubmit(e){
e.preventDefault();

}
  return (
    <div className=''>
    <label htmlFor=""></label>
    <input type="text" name="" id="" 
    />
    <button onClick={handilesubmit}>Add</button>

    </div>
    
  )
}

export default Content
