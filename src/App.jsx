import {  } from 'react'
import { Route,Routes } from 'react-router-dom'
import Notfound from './Pages/Notfound'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import Vedio from './Pages/Vedio'
import Videos from './Components/Vedios'


function App() {
  

  return (

<>

<Routes>

<Route path='/' element= {<Home/>}/>
<Route path='vedio' element= {<Vedio/>}/>
<Route path='*' element= {<Notfound/>}/>

</Routes>

</>
  )
}

export default App
