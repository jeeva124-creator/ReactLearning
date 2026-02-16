import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useReducer } from 'react'

function App() {
  const [count, setCount] = useState(0)
  let reduser=(atate,action)=>{
    q
  }
  useReducer(reduser,{count:0})

  return (
    <>
   

      <h1>Use reducer hook</h1>
      <div  className="card">
 <button onClick={() => setCount((count) => count + 1)}>
           Increment  
        </button>
        
      </div >
      <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
       Increus
        </button>
          <button onClick={() => setCount((count) => count>0 ? count - 1 : 0 )}>
        Decrement  
        </button>
          <button onClick={() => setCount((count) => count =0)}>
        Reset  
        </button>
        <p>
          {count}
        </p>
      </div>
      
    </>
  )
}

export default App
