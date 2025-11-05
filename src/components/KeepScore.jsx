//component to display score
function KeepScore({currentScore,bestScore}){
    return(
        <>
            <p>Current Score: {currentScore}</p>
            <p>Best Score: {bestScore}</p>
        </>
    )
}

export { KeepScore }