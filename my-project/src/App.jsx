import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import React from 'react'

import Navbar from './Component/Navbar.jsx'
import Body from './Component/Body.jsx'
import Section from './Component/Section.jsx'
import Footer from './Component/Footer.jsx'
import Section2 from './Component/Section2.jsx'
import Ourstory from './Page/Ourstory.jsx'


function App() {

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<>
            <Body />
            <Section />
            <Section2 />
            <Footer />
          </>} />
          <Route path="/ourstory" element={<Ourstory />} />
        </Routes>
      </Router>
    </>
  )
}

const Home = () => {
  return (
    <div>
      <h1>welcom to home page</h1>
    </div >
  )
}
export default App;
