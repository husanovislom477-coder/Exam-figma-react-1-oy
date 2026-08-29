import React, { useState } from 'react'
import Header from './components/Header/Header'
import Dashboard from './components/Dashboard/Dashboard'


function App() {
  const [mode, setMode] = useState(true);
  return (
    <div className='max-w-[1500px] w-full m-auto'>
      <Header mode={mode} setMode={setMode} />
      <Dashboard mode={mode} setMode={setMode}/>
    </div>
  )
}

export default App
