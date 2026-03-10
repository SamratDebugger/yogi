import { NavLink } from "react-router";

export default function Menu() {
  const actv = ({ isActive }) =>
    isActive ? "active:text-main-hover text-main-hover" : "";
  return (
    <>
      <li>
        <NavLink to="/" className={actv}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/course" className={actv}>
          Course
        </NavLink>
      </li>
      <li>
        <NavLink to="/instructors" className={actv}>
          Instructors
        </NavLink>
      </li>
      <li>
        <NavLink to="/event" className={actv}>
          Event
        </NavLink>
      </li>
    </>
  );
}
