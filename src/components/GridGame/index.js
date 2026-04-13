import "./index.css"
import {useState } from "react"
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


let definedBoxes
const GridGame=()=>{
    const [dimension,setDimension]=useState(3)
    const [squares,setSquares]=useState(Array(dimension*dimension).fill(null))
    const [coloredBoxes,setColoredBoxes]=useState(getColoredBoxesIndexs(dimension))
    const [selectedBoxes,setSelectedBoxes]=useState([])
     

     
    if(coloredBoxes.length>1){
        definedBoxes=coloredBoxes
         
    }
    
    const onChangeSelectedBoxes=(i)=>{
        setSelectedBoxes([...selectedBoxes,i])
    }

    const onClickNextDimension=()=>{
        setDimension(dimension+1)
        setColoredBoxes(getColoredBoxesIndexs(dimension+1))
        setSelectedBoxes([])
        setSquares(Array((dimension+1)*(dimension+1)).fill(null))
        
    }

     
    const timerId=setTimeout(()=>{
        setColoredBoxes([])
    },5000)

    if (coloredBoxes.length===0){
        clearTimeout(timerId)
    }

     

    return(
        <div>
            Grid Game
            <div>
                <p>Dimension : {dimension}</p>
                {
                    squares.map((eachSquare,index)=>{if (index%dimension===0){
                        return <>
                            <br/>
                            <Grid key={index} id={index}
                            updateSelectedBoxes={onChangeSelectedBoxes}
                            isColored={coloredBoxes.includes(index)}
                            isSelected={selectedBoxes.includes(index)}/>
                        </>
                    } 
                    return <Grid key={index} id={index}
                            updateSelectedBoxes={onChangeSelectedBoxes}
                            isColored={coloredBoxes.includes(index)}
                            isSelected={selectedBoxes.includes(index)}/>
                })
                }
            </div>
             
        </div>
    )
}

export default GridGame

 