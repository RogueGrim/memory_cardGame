import { useState, useEffect } from 'react'
import './App.css'
import { KeepScore } from './components/KeepScore'
import { RenderImage } from './components/RenderImage'
import { getImages } from './data/data'


function App() {

  const [Data, setData] = useState([])
  const [clicked, setClicked] = useState([])

  const [currentScore, setCurrentScore] = useState(0)
  const [bestScore,  setBestScore] = useState(0)
  
  useEffect(()=>{
    getImages()
    .then((res)=>setData(res)) //resolves the promise and sets the array into state
  },[])

  const setScore = ()=>{
    if(currentScore == bestScore){
      setCurrentScore(currentScore+1)
      setBestScore(bestScore+1)
    }else{
      setCurrentScore(currentScore+1)
    }
  }

  const handleClick = (e)=>{
    const key = e.target.id
    if(clicked.includes(key)){
      setCurrentScore(0)
      setClicked([])
    }else{
      setClicked((prev)=>[...prev,key])
      setScore()
    }
  }

  return(
    <>
      <header>Memory Game</header>
      <div className='scoreDiv'>
        <p>Click on the Images, But dont Click the Same one as before</p>
        <KeepScore currentScore={currentScore} bestScore={bestScore}/>
      </div>
      <div className="imageDiv">
        <RenderImage Data={Data} handleClick={handleClick}/>
      </div>
    </>
  )
}

export default App
