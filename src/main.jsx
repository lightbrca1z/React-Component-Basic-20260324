import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ForList from './ForList.jsx'
import books from './book.js'
import ForNest from './ForNest.jsx'
import SelectComp from './SelectComp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ForList src={books} /> */}
    {/* <ForNest src={books} /> */}
    <SelectComp />
  </StrictMode>
)
