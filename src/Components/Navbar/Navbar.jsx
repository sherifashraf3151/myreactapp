import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light position-sticky top-0">
      <div className="container d-flex justify-content-between">
        <Link className="navbar-brand text-light fw-bolder" to="/"> START FRAMEWORK</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse position-relative" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex gap-5">

            <li className="nav-item rounded-3">
              <NavLink to="/about" className={({ isActive }) => `nav-link text-light fw-bolder ${isActive ? 'active' : ''}`}> About </NavLink>
            </li>

            <li className="nav-item rounded-3">
              <NavLink to="/portfolio" className={({ isActive }) => `nav-link text-light fw-bolder ${isActive ? 'active' : ''}` }> Portfolio </NavLink>
            </li>

            <li className="nav-item rounded-3">
              <NavLink to="/contact" className={({ isActive }) => `nav-link text-light fw-bolder ${isActive ? 'active' : ''}` }> Contact </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  )
}
