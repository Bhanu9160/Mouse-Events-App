import {useState} from "react";
function Hey(){
    const[message,setMessage] = useState("perform mouse action");
    return(
        <div
            style={{
                width:"400px",
                height:"300px",
                border:"2px black solid",
                textAlign:"center"
            }}
            onClick={()=> setMessage("clicked")}
            onDoubleClick={()=>setMessage("Double clicked")}
            onMouseEnter={()=>setMessage("Mouse entered")}
            onMouseLeave={()=>setMessage("Mouse leaved")}
            onMouseOver={()=>setMessage("Mouse overed")}
            onMouseOut={()=> setMessage("Mouse out")}
            onMouseUp ={()=>setMessage("Mouse button  released")}
            onMouseDown={()=>setMessage("Mouse downed")}
            onWheel={()=>setMessage("Scrolling")}>
            <h2>{message}</h2>
        </div>
    );
}export default Hey;