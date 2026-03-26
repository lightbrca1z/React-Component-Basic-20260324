import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ForList from './components/ForList.jsx'
import books from './book.js'
import ForNest from './components/ForNest.jsx'
import SelectComp from './components/SelectComp.jsx'
import SelectStyle from './components/SelectStyle.jsx'
import EventMouse from './components/EventMouse.jsx'
import EventCompare from './components/EventCompare.jsx'

/** フルリロードのたびに light / dark を交互に切り替える */
const SELECT_STYLE_MODE_KEY = 'component-basic-select-style-mode'
const prevMode = localStorage.getItem(SELECT_STYLE_MODE_KEY)
const styleMode = prevMode === 'light' ? 'dark' : 'light'
localStorage.setItem(SELECT_STYLE_MODE_KEY, styleMode)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <ForList src={books} /> */}
    {/* <ForNest src={books} /> */}
    {/* <SelectComp /> */}
    {/* <SelectStyle mode={styleMode} /> */}
    {/* <EventMouse
      alt="ロゴ画像"
      defaultSrc="https://www.web-deli.com/image/linkbanner_l.gif"
      afterSrc="https://www.web-deli.com/image/home_chara.gif"
    /> */}
    <EventCompare/>  
  </StrictMode>
)
