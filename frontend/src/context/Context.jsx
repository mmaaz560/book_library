import {  createContext, useContext, useState } from "react";

export const Appcontext = createContext()

export const AppProvider =({ children })=>{
    const [uploadBook , setuploadBook] = useState(false)
    const [getallBook , setgetallBook] = useState(false)
    return <Appcontext.Provider value={{ uploadBook, setuploadBook, getallBook, setgetallBook }}>
        {children}
    </Appcontext.Provider>
}

export const useGlobel=() =>{
    return useContext(Appcontext)
}


export default AppProvider;