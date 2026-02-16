import React from 'react'
import Counter from './counter';

function Content() {
let user='jeeva'
  function printsomting(e){
    console.log(e.target.innerText);
    user="Rangasamy"
  }

  return (
    <main className='main'>
      <h2>Hello content {user}</h2>
      <button onClick={printsomting}> click me </button>
    <Counter/>
    </main>
  )
}

export default Content
