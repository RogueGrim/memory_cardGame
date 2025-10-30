import { useState } from 'react'
import './App.css'
import { KeepScore } from './components/KeepScore'
import { RenderImage } from './components/RenderImage'


function App() {

  const [currentScore, setCurrentScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  
  return(
    <>
      <header>Memory Game</header>
      <div className='scoreDiv'>
        <p>Click on the Images, But dont Click the Same one as before</p>
        {<KeepScore current={currentScore} best={bestScore}/>}
      </div>
      <div className="imageDiv">
        <RenderImage/>
      </div>
    </>
  )
}

export default App
