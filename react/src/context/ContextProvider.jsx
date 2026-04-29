import { createContext } from "react";
import { useState } from "react";

const AppContext = createContext({
    text :"",
    setText:""
})

const AppContextProvider = ({children})=>{
const[text,setText] =useState("")

return(
    <AppContext.Provider  value={{text,setText}}>
    {children}
    </AppContext.Provider>
)
}

export {AppContext,AppContextProvider}