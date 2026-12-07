import { createContext, useContext, useState } from "react";


const authContext = createContext(null);

export default function AuthProvider({children}){
    const[user, setUser] = useState("Test User");

    return( 
        <authContext.Provider value={
            {user, setUser} 
        }>
        {children}
    
        </authContext.Provider>);
}

export function useAuthContext() {
  return useContext(authContext);
}

