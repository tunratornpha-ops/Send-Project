import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Component/Navbar.jsx'
import Body from './Component/Body.jsx'
import Section from './Component/Section.jsx'
import Footer from './Component/Footer.jsx'
import Section2 from './Component/Section2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <Body />
    <Section />
    <Section2 />
    <Footer />
  </StrictMode>,
)
