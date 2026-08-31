import { createContext } from "react";
import { useState , useContext } from "react";
import SnackBar from "../components/SnackBar";


const SnackBarContext = createContext({});

export const SnackBarProvider = ({ children }) => {
    
    const [open, setOpen] = useState(false);
    const [message,setMessage] = useState("");
    
    function showHideSnackBar(msg) {
    setMessage(msg);
    setOpen(true);
    setTimeout(() => {
        setOpen(false);
    }, 2000)
    }   

    return (
        <SnackBarContext.Provider value={{showHideSnackBar}}>
            <SnackBar open={open} message={message}/>
            {children}
        </SnackBarContext.Provider>
    );
}

export const useSnackBar = () => {
    return useContext(SnackBarContext);
}