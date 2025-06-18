import {NavLink} from "react-router-dom";

export default function Navigation() {
    return (
        <nav className="navigation container">
            <ul>
                <li>
                    <NavLink to="/employee-list">View Current Employees</NavLink>
                </li>
            </ul>
        </nav>
    );
}