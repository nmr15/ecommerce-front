import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ConsoleContext, useConsoles } from '../../context/ConsoleContext'
import './navbar.scss'

const Navbar = () => 
{
  const { data: consoles, loading: consolesLoading, error: consolesError } = useConsoles();
  // const { data, loading, error } = useContext(ConsoleContext)

  if (consolesLoading) return <p>Loading data from backend</p>;
  if (consolesError) return <p>Error: (error)</p>;

  return (
    <>
      <header className="header">
        <div className="header-logo">
          <a href="#">Logo</a>
        </div>
        <div className="header-links">
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/register">Register</Link>
          </li>
        </div>
      </header>
      <nav className="navbar">
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          {consoles.map((console) =>(
            <li key={console._id}><a href="#">{console.name}</a></li>
          ))}
          {/* <li><a href="#">Home</a></li>
          <li><a href="#">PS5</a></li>
          <li><a href="#">PS4</a></li>
          <li><a href="#">Nintendo Switch 2</a></li>
          <li><a href="#">Nintendo Switch </a></li>
          <li><a href="#">Xbox Series X</a></li>
          <li><a href="#">Xbox One</a></li> */}
        </ul>
      </nav>
    </>
  )
}

export default Navbar
