import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="glass navbar">
      <h2>🌦️ WeatherNow</h2>
      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
