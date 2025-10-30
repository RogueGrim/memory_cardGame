//component to display score
function KeepScore({current,best}){
    return(
        <div className="score">
            <p>Current Score: {current}</p>
            <p>Best Score: {best}</p>
        </div>
    )
}

export { KeepScore }