import { useState } from "react"

export default function (){
    const [runs, setRuns]= useState(0)

    const handleSingle =() =>{
        const updateRuns = runs + 1
        setRuns(updateRuns)
    }
    const handlefour =() =>{
        const updateRuns = runs + 4
        setRuns(updateRuns)
    }
    const handlesix =() =>{
        const updateRuns = runs + 6
        setRuns(updateRuns)
    }
    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            {
                runs >= 50 && <p>Half Century</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>1</button>
            <button onClick={handlefour}>4</button>
            <button onClick={handlesix}>6</button>
        </div>
    )
}