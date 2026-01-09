import React from 'react'
import { BrowserRouter as router, routes ,route } from 'react-router-dom'
function mm() {
  return (
    <div>
     <router>
        <navbar/>
        <routes>
       <route path ='/' element={<home/>}/>
        </routes>
     </router>
    </div>
  )
}

export default mm
