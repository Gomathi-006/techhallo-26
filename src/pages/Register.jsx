import { Link } from "react-router-dom";
import SpaceBackground from "../components/SpaceBackground";
import CursorTrail from "../components/CursorTrail";

export default function Register(){

return(

<div className="register-page">

<CursorTrail/>
<SpaceBackground/>

{/* Top Right Anchors */}

<div className="nav-top">

<Link to="/home">Home</Link>
<Link to="/events">Events</Link>
<Link to="/register"className="active-nav">Register</Link>
<Link to="#">Map</Link>
<Link to="#">Coordinators</Link>

</div>


{/* Registration Content */}

<div className="register-container">

<h1 className="register-title">TECHHELLO'26</h1>

<p className="register-info">
Anna University Regional Campus Tirunelveli <br/>
Department of Computer Science and Engineering
</p>

<p className="register-details">

TECHHELLO'26 is a technical symposium designed to explore creativity,
innovation, and technical knowledge through various technical and
non-technical events.

</p>

<div className="register-meta">

<p>📅 Event Date : March 26, 2026</p>

<p>💰 Registration Fee : ₹200</p>

</div>

<button
className="register-btn"
onClick={()=>window.open("YOUR_GOOGLE_FORM_LINK","_blank")}
>

Register Now

</button>

</div>

</div>

)

}