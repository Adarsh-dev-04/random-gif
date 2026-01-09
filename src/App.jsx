import { useState } from 'react'
import './App.css'
import Random from './Components/Random'
import Tag from './Components/Tag'

function App() {

  return (
    <div className='w-full h-full flex flex-col bg-blue-500'>
      <h1 className='bg-white rounded-lg text-center text-3xl m-2 py-1'>Random Gif</h1>
      <div className='flex flex-col items-center'>
        <Random />
        <Tag />
      </div>
    </div>
  )
}

export default App
