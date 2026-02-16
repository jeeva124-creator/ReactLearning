import React, { useState } from 'react'

function Counter() {

 let [count,setcount]=useState(0)
 let [sampl,setsample]=useState(()=>{
  return returnstate()
 })
    function handelincrease(){
setcount(count+1)
 
   
    }
    function returnstate()
    {
      console.log(100);
      
      return 100
    }
    function handildecrease(){
setcount(count-1)
    }
   
 
  return (
    <div>
      <h1>Counter application -{count} -{sampl}</h1>
      <button onClick={handelincrease}>increase</button>
      <button onClick={handildecrease}>decrease</button>
    </div>
  )
}

export default Counter
