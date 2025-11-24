import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import BgChnager from './bgChanger'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BgChnager />
    </>
  )
}

export default App
