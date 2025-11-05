function randomiser(){
    let Num = []
    while(Num.length < 10){
        const num = Math.floor(Math.random()*20)
        if(Num.includes(num)){
            continue
        }else{
            Num.push(num)
        }
    }
    return Num
}

function RenderCard({id,url,handleClick}){
    return(
        <div className="imageCard" id={id} onClick={(e)=>handleClick(e)}>
            <img className="image" src={url} alt="Image" id={id} />
        </div>
    )
}

//componnent to render Images
function RenderImage({Data,handleClick}){
    const num = randomiser()
    return(
        <>
            {
                Data.length > 0 ? (
                    num.map((img)=><RenderCard  key={img} id={Data[img].id} url={Data[img].url} handleClick={handleClick}/>)
                ):(<p>Loading Images...</p>)    
            }   
        </>    
    )
}

export { RenderImage }