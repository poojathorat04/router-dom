import React from 'react';
import { Link } from 'react-router-dom';

function Navbar(props) {
    return (
        <div>
           <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Codingwale</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          {/* <a className="nav-link active" aria-current="page" href="#">Home</a> */}
          <Link to="/" className="nav-link active">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/about" className="nav-link active">About</Link>
        </li>
        <li className="nav-item">
          <Link to="/contact" className="nav-link active">Contact</Link>
        </li>
        <li className="nav-item">
          <Link to="/products" className="nav-link active">Products</Link>
        </li>
        <li className="nav-item">
          <Link to="/movies" className="nav-link active">Movies</Link>
        </li>
        
        <li className="nav-item">
          <Link to="/students" className="nav-link active">Students</Link>
        </li>
        
        
        <li className="nav-item">
          <Link to="/searchparam" className="nav-link active">Search Param</Link>
        </li>

        
        <li className="nav-item">
          <Link to="/mit" className="nav-link active">MIT</Link>
        </li>
      </ul>
      
    </div>
  </div>
</nav>
        </div>
    );
}

export default Navbar;