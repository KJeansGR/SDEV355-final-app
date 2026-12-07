import { Link } from "react-router-dom";
import { tickets,} from "../data/tickets";

export default function TicketList() {
    //get list from context


    return (
        <section>
            <h2>Tickets</h2>
            <ul className="ticket-list">
                {/* Map List into <li>*/}
                {tickets.length > 0 &&
                    tickets.map((tick) => 
                    <li key={tick.id}>
                        <Link to={`/tickets/${tick.id}`}>{tick.subject}</Link>

                    </li>)
                }
            </ul>
        </section>
    );
} 
