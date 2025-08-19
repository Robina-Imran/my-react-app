import React, { useState,useEffect } from "react";

// const SimplePg = () =>{
    function SimplePg() {
    const [count, setCount] = useState(0);
    const handleClick = () => setCount(count + 1);
    return(
        // <>
        // <button onClick = {handleClick}>Increase</button>
        // <div>{count}</div>
        // </>
        <div>
            <h1>counter: {count}</h1>
            <button style={{margin:'50px'}} onClick = {handleClick}>Increment</button>
            <button style={{margin:'50px'}} onClick = {()=>setCount(count-1)}>Decrease</button>
        </div>
      
    );
}
export default SimplePg;

