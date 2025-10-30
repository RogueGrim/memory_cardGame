import { useEffect, useState } from "react"
import { getImages } from "../data/data"

function randomiser(){
    let Num = []
    for(let i=0; i<10; i++){
        Num.push(Math.floor(Math.random()*20))
    }
    return Num
}

//componnent to render Images
function RenderImage(){

    const [Data, setData] = useState([])
    const [num, setNum] =useState(randomiser())
    
    useEffect(()=>{
        getImages()
        .then((res)=>setData(res)) //resolves the promise and sets the array into state
    },[])
    return(
        <>
            {
                Data.length > 0 ? (
                    num.map((e)=>(
                        <div className="imageCard" key={Data[e].id}>
                            <img className="image" src={Data[e].url} alt="GIF" />
                        </div>
                    ))
                ):(<p>Loading Images...</p>)    
            }   
        </>    
    )
}

export { RenderImage }