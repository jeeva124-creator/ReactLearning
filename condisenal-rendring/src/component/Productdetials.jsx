import React, { useContext } from 'react'

import { UserContext } from '../App'
function Productdetials({ deepName, deepPrice, deepDescription }) {
   let resivevalue=useContext(UserContext)
   console.log(resivevalue);
   
  return (

    <div>
      <section>
        <h3>{deepName}</h3>
        <p>{deepPrice}</p>
        <p>{deepDescription}</p>
      </section>
    </div>
  )
}

export default Productdetials
