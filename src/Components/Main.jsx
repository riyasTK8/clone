import React from "react";
import Sidebar from "./Sidebar";
import Videos from "./Vedios";
const Main = ()=>{

    return(
      
        <>
        <div className="w-[100%] h-[100%] bg-black flex">
         <Sidebar/>
         <Videos/>
         
       

        </div>
        </>
    )
}

export default Main