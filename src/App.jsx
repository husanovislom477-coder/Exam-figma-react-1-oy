import React, { useState } from 'react'
import Header from './components/Header/Header'
import Dashboard from './components/Dashboard/Dashboard'
import "./App.css"


function App() {
  const [mode, setMode] = useState(true);
  return (
    <div className='w-[100%] salom'>
      <Header mode={mode} setMode={setMode} />
      <Dashboard mode={mode} setMode={setMode}/>
    </div>
  )
}

export default App