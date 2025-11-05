import { useState, useEffect } from 'react'
import './App.css'
import { KeepScore } from './components/KeepScore'
import { RenderImage } from './components/RenderImage'
import { getImages } from './data/data'
import { YouLose } from './components/YouLose'

function App() {

  const [Data, setData] = useState([])//state for recieving the api data
  const [clicked, setClicked] = useState([]) // state for holding clicked images

  const [currentScore, setCurrentScore] = useState(0) //current score
  const [bestScore,  setBestScore] = useState(0) // best score
  
  const [lose, setLose] = useState(false)//holding state for loss
  
  useEffect(()=>{
    getImages()
    .then((res)=>setData(res)) //resolves the promise and sets the array into state
  },[])

  //function to update the score states
  const setScore = ()=>{
    if(currentScore == bestScore){
      setCurrentScore(currentScore+1)
      setBestScore(bestScore+1)
    }else{
      setCurrentScore(currentScore+1)
    }
  }
  //function to handle the main logic of the game
  const handleClick = (e)=>{
    const key = e.target.id
    //if else block to check win
    if(clicked.includes(key)){
      setCurrentScore(0)
      setClicked([])
      setLose(true)
    }else{
      setClicked((prev)=>[...prev,key])
      setScore()
    }
  }

  useEffect(()=>{
    //timer to remove lose banner 
    if(lose){
      setTimeout(()=>{
        setLose(false)
      },2000)
    }
  })

  return(
    <>
      <header>
        <div className="titleDiv">
          <h1>Memory Game</h1>
          <p>Click on the Images, But dont Click the Same one as before</p>
        </div>
        <div className='scoreDiv'>
          <KeepScore currentScore={currentScore} bestScore={bestScore}/>
        </div>
      </header>
      {lose ? <YouLose/>:null}
      <div className="imageDiv">
        {lose ? null:  <RenderImage Data={Data} handleClick={handleClick}/>}
      </div>
    </>
  )
}

export default App
