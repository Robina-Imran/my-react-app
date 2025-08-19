import React, { useState,useEffect } from "react";   

   function SimpleEff() {
    const [count1, setCount1] = useState(0);
    const handleClick = () => {setCount1(count1 + 1);
    };

      useEffect (() => {
    //     console.log("My counter change effect by useEffect:");

    //  }, []); //incase of empty depecdency array effect function runs once..............
       console.log("My counter change effect by useEffect:", count1);

     }, [count1]);//runs on state/prop/count change

//     const timer = setInterval (() => {
//         console.log("timer");

//     },1000);

//................
    
//     return() => {
//         clearInterval(timer);
//         console.log("Timer cleanup");
//     };
// },[]);
return ( 
        // <>
        // <button onClick = {handleClick}>Increase</button>
        // <div>{count}</div>
        // </>
        <div>
            <h1>counter1: {count1}</h1>
            <button style={{margin:'50px'}} onClick = {handleClick}>Increment1</button>
        </div>
      
    );
}

export default SimpleEff;