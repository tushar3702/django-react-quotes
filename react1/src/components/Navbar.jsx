import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Navbar() {
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleLogout = async() => {
     try {
      const URL = 'http://127.0.0.1:8000/users/api/log_out/'
      const res = await axios.post(URL);
      setMessage(res.data.message);
    } catch (err) {
      if (err.response && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong");
      }
    }
  }

  return (
    <>

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Quotes App</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">View Quotes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/qouteform">Add Quote</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/random">Quote Of The Day</Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link" to="/signup">Sign Up</Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link" to="/login">Log In</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/login" onClick={handleLogout}>Log Out</Link>
            </li>
          </ul>
        </div>
      </div>
      </nav>
    <div className="contaner mt-5">

     {message && 
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          <strong>{message }</strong>
          <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
       }

    {error && 
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <strong>{error}</strong>
          <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
       }
    </div>
    </>
  );
}

export default Navbar;
