import React from 'react'
import Demo from './components/Demo'
import './App.css'
import Nav from './components/Nav'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Details from './components/Details'
import AddDoctor from './components/AddDoctor'
import EditDoctor from './components/EditDoctor'

function App() {

  return (
    <div>
        <BrowserRouter>
            <Nav/>  
            {/* routes */}
            <Routes>
              <Route path="/" element={<Demo/>}/>
              <Route path="/add" element={<AddDoctor/>}/>
              <Route path='/doctor/:id' element={<Details/>}/>
              <Route path='/edit/:id' element={<EditDoctor/>}/>

              <Route path="*" element={<h1>no page found</h1>}/>
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
