import { useContext } from "react";
import { AppContext } from "./context/ContextProvider";
export default function Message(){
    const{text,setText} = useContext(AppContext)
    return(
        <>
        <h1>Message:{text}</h1>
        <button onClick={()=>setText('How is Going Today')}>Click me</button>
        </>
    )
}