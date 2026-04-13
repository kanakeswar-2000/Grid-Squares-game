import "./index.css"

const Grid=(props)=>{
    const {isSelected,isColored,updateSelectedBoxes,id}=props
    
     
    return <button 
                onClick={()=>updateSelectedBoxes(id)}
                className={isSelected || isColored?"square color-square":"square"}>

    </button>
}
export default Grid