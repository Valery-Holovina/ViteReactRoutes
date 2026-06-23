import { NavLink, Outlet } from "react-router-dom"
 
export const About = () =>{

    const getTabClass = ({ isActive }) => (isActive ? 'tab-link tab-link--active' : 'tab-link')
 
    return(
    <section>
        <h2>About Page</h2>
        <div className="tab-nav">
<NavLink to="contacts" className={getTabClass}>

          Contacts
</NavLink>
<NavLink to="team" className={getTabClass}>

          Team
</NavLink>
<NavLink to="map" className={getTabClass}>

          Map
</NavLink>

<br></br>
<Outlet />
</div>
 
    </section>
    )
}