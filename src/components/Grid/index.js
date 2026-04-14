import "./index.css"

const Grid=(props)=>{
    const {isSelected,isColored,updateSelectedBoxes,id,isSelectionOn}=props
    
     
    return <button 
                onClick={()=>updateSelectedBoxes(id)}
                className={(isSelected && isSelectionOn) || isColored ?"square color-square":"square"}>
                 
    </button>
}
export default Grid