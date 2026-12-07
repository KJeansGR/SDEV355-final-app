import { useParams} from "react-router-dom";
import { tickets } from "../data/tickets";
import NotFound from "./NotFound";

export default function TicketDetail() {
    const params = useParams(); 
    if(!params.id){return}

    const tick = tickets.find((t) => t.id == params.id) || null
     
    if(!tick){
       return <NotFound /> 
    } 

    return (
    <section>
        <h2>Ticket</h2>
        <p className="meta">Subject: {tick.subject}</p>
        <p className="meta">Status: {tick.status}</p>
        <p className="meta">Priority: {tick.priority}</p>
        <p className="meta">Opened by: {tick.openedBy}</p>

    </section>
    );
}
