import "./index.css"
import {useState , useEffect} from "react"
import Grid from "../Grid"

const getColoredBoxesIndexs=(g)=>{
    const list_indexs=[]
    let i=0
    while (i<g){
         
        let index=Math.floor(Math.random()*g+(g*i))
        list_indexs.push(index)
        i=i+1
    }
     
    return list_indexs
}


 
const GridGame=()=>{
    const [dimension,setDimension]=useState(2)
    const [squares,setSquares]=useState(Array(dimension*dimension).fill(null))
    const [coloredBoxes,setColoredBoxes]=useState(getColoredBoxesIndexs(dimension))
    const [definedBoxes,setDefinedBoxes]=useState([])
    const [selectedBoxes,setSelectedBoxes]=useState([])
    const [isSelectionOn,setIsSelectionOn]=useState(false)
     
     
    
    const onChangeSelectedBoxes=(i)=>{
        if(isSelectionOn && selectedBoxes.includes(i)){
            setSelectedBoxes(prevState=>prevState.filter(eachBox=>eachBox!==i))
        }
        if (isSelectionOn && selectedBoxes.length<definedBoxes.length
            && !selectedBoxes.includes(i)
        ){
            setSelectedBoxes([...selectedBoxes,i])
        }
    }

    const onClickNextDimension=()=>{
        setDimension(dimension+1)
        setColoredBoxes(getColoredBoxesIndexs(dimension+1))
        setSelectedBoxes([])
        setSquares(Array((dimension+1)*(dimension+1)).fill(null))
        setIsSelectionOn(false)
    }

    const onClickTryAgain=()=>{
        setDimension(dimension)
        setColoredBoxes(getColoredBoxesIndexs(dimension))
        setSelectedBoxes([])
        setIsSelectionOn(false)
    }
     
    const timerId=setTimeout(()=>{
            setDefinedBoxes(coloredBoxes)
            setColoredBoxes([])
            setIsSelectionOn(true)
        },dimension*1000)
    
    if (coloredBoxes.length===0){
        clearTimeout(timerId)
    }

    console.log(definedBoxes)
    console.log(selectedBoxes)
    
    const isEqual =
                    [...definedBoxes].sort().every((val, index) => val === [...selectedBoxes].sort()[index]);
    return(
        <div>
            Grid Game
            <div>
                {dimension>2 && <p>Congratulations! You completed Dimension {dimension-1}</p>}
                {dimension===2 ?<p>Dimension : {dimension}</p> :<p>Now Dimension : {dimension}</p>}
                {
                    squares.map((eachSquare,index)=>{if (index%dimension===0){
                        return <>
                            <br/>
                            <Grid key={index} id={index}
                            updateSelectedBoxes={onChangeSelectedBoxes}
                            isColored={coloredBoxes.includes(index)}
                            isSelectionOn={isSelectionOn}
                            isSelected={selectedBoxes.includes(index)}/>
                        </>
                    } 
                    return <Grid key={index} id={index}
                            updateSelectedBoxes={onChangeSelectedBoxes}
                            isColored={coloredBoxes.includes(index)}
                            isSelectionOn={isSelectionOn}
                            isSelected={selectedBoxes.includes(index)}/>
                })
                }
            </div>
            {selectedBoxes.length>=definedBoxes.length && !isEqual && isSelectionOn && 
                    <div>
                        <p>You have selected the wrong boxes</p>
                        <button onClick={onClickTryAgain}>Try again</button>
                    </div>}
            {isEqual && isSelectionOn && onClickNextDimension()}
            {selectedBoxes.length<definedBoxes.length && isSelectionOn && <p>Select the Boxes</p>}
        </div>
    )
}

export default GridGame

