import { useState } from "react";

function Darkmode(){
    const  [isDarkMode,setIsDarkMode]= useState(false)

    const Handleclick=()=>{
        setIsDarkMode(!isDarkMode)
    }

    return(
        <div style={{
            backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
            color:isDarkMode ? "#ffffff" : "#000000",
            minHeight: "100vh",
            alignItems: "center",
            textAlign: "center",
            display: "flex",
            flexDirection: "column", 
            justifyContent:"center",
             padding: "20px",
        }}>
            <h1>{isDarkMode ? "Dark Mode" : "Light Mode"}</h1>
            <button onClick={Handleclick}
            style={{
          backgroundColor: "#4dabf7",   
          color: "white",             
          padding: "12px 24px",       
          border: "none",             
          borderRadius: "8px",        
          fontSize: "16px",          
          cursor: "pointer",          
          marginTop: "20px",          
        }}
            >switch to {isDarkMode ? "Light":"Dark"}Mode</button>

        </div>
    )
}

export default Darkmode