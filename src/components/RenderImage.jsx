function randomiser(){
    let Num = []
    for(let i=0; i<10; i++){
        Num.push(Math.floor(Math.random()*20))
    }
    return Num
}

//componnent to render Images
function RenderImage({Data,handleClick}){
    const num = randomiser()
    return(
        <>
            {
                Data.length > 0 ? (
                    num.map((img,i)=>(
                        <div className="imageCard" key={i} id={Data[img].id} onClick={(e)=>handleClick(e)}>
                            <img className="image" src={Data[img].url} alt="GIF" id={Data[img].id} />
                        </div>
                    ))
                ):(<p>Loading Images...</p>)    
            }   
        </>    
    )
}

export { RenderImage }