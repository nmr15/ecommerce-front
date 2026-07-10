import { useContext } from 'react';
import { ConsoleContext } from '../../context/ConsoleContext'
import './navbar.scss'

const Navbar = () => 
{
  // const { data: consoles, loading: consolesLoading, error: consolesError } = useConsoles();
  const { data, loading, error } = useContext(ConsoleContext)

  if (loading) return <p>Loading data from backend</p>;
  if (error) return <p>Error: (error)</p>;

  return (
    <>
      <header className="header">
        <div className="header-logo">
          <a href="#">Logo</a>
        </div>
      </header>
      <nav className="navbar">
        <ul className="navbar-links">
          {data.map((console) =>(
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
