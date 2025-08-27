import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import List from './Pages/List'
import Detail from './Pages/Detail'


function App() {
  return (
   <Routes>
     <Route path='/' element={<Login/>}/>
      <Route path='/list' element={<List/>}/>
     <Route path="/detail/:id" element={<Detail />} />
   </Routes>
  )
}

export default App