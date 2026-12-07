// SDEV 355 Final — your work goes here.
//
// Part 1 asks you to add client-side routing here.
// Part 2 asks you to wrap the routed application in your auth provider.
//
// The exercise document is the source of truth for what this file has to do.
import { Link, Route, Routes } from "react-router-dom";
import Layout from "./layouts/Layout.jsx";
import TicketList from "./pages/TicketList.jsx";  
import TicketDetail from "./pages/TicketDetail.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useAuthContext } from "./context/AuthProvider.jsx";
import ProtectedDetails from "./pages/ProtectedDetails.jsx";

export default function App() {
    const {user, setUser} = useAuthContext();


    function handleSignOut(){
        setUser(null);
    }
    return (
        <>
            <h1 className="site-header">Campus Help Desk
            <nav className="site-nav"> 
                <Link to={"/"}>Tickets</Link>
                {user ? 
                    <>
                        <span className="nav-user">Signed in as {user}</span>
                        <button className="link-button" onClick={handleSignOut}>Sign out</button>
                    </>
                    :
                    <Link to={"/login"}>Login</Link>
                } 
            </nav>
            </h1>
                <Routes>
                    <Route  element={<Layout  />}>
                        <Route index path="/"element={<TicketList /> } ></Route>
                        <Route element={<ProtectedDetails />}>
                            <Route path="/tickets/:id" element={<TicketDetail />}></Route>
                        </Route>
                        <Route path="/login" element={<Login />}></Route>
                        <Route path="*" element={<NotFound />}></Route>         
                    </Route>
                </Routes>
        </>
    );
}
