import { Outlet, useParams} from "react-router-dom";
import { tickets } from "../data/tickets";
import NotFound from "./NotFound";
import Login from "./Login";
import { useAuthContext } from "../context/AuthProvider";

export default function ProtectedDetails() {
   
    const {user} = useAuthContext();
    if(!user){
       return <Login />
    } 


    const params = useParams(); 
    if(!params.id){return}

    const tick = tickets.find((t) => t.id == params.id) || null
     
    if(!tick){
       return <NotFound /> 
    }

    return (
        <Outlet /> 
    );
}
