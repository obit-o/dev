import React from 'react'
import { NavLink } from 'react-router'
import { Link } from 'react-router-dom'


export default function Navbar(props) {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary mb-9 bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">{props.brand}</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
              </li>
              {/* <li className="nav-item">
                <a className="nav-link" href="#">Features</a>
              </li> */}
              <li className="nav-item">
                <Link className="nav-link " to="/About"> About{props.AboutText}</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container text-center">
  <div className="row">
    <div className="bg-primary col">
      priti
    </div>
    <div className="col">
      weds
    </div>
    <div className="col">
      udit 
    </div>
  </div>
</div>
</>
  )
}
