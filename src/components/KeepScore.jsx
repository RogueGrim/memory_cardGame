//component to display score
function KeepScore({currentScore,bestScore}){
    return(
        <div className="score">
            <p>Current Score: {currentScore}</p>
            <p>Best Score: {bestScore}</p>
        </div>
    )
}

export { KeepScore }