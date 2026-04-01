import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-top">
        <div className="navbar-hamburger">
          <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-bd95cf220108c39e.svg" alt="" />
          <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-c9f238f5b089e38b.svg" alt="" />
          <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-2ff705d1810ef164.svg" alt="" />
        </div>
        <div className="navbar-title">Find Your Perfect Nail Design</div>
        <div className="navbar-search">
          <div className="search-box">
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-3615c31719901c9c.svg" alt="search" className="search-icon" />
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-3d7e69c07c32a6cb.svg" alt="" className="search-line" />
            <span className="search-text">Search</span>
          </div>
          <button className="signup-btn">Sign up</button>
        </div>
      </div>
      <div className="navbar-bottom">
        <div className="navbar-logo">
          <div className="logo-icon">
            <img src="https://cdn.codia.ai/figma/jMiJhguhCLTJIg5Y0cmIuu/img-10ab2c3f0215bd62.png" alt="logo" />
          </div>
          <span className="logo-nail">Nail</span>
          <span className="logo-art">Art</span>
          <span className="logo-studio">Studio</span>
        </div>
        <ul className="navbar-links">
          <li><a href="#">Daily Inspiration</a></li>
          <li><a href="#">Categories</a></li>
          <li><a href="#">Top Rated Designs</a></li>
          <li><a href="#">Book an Appointment</a></li>
        </ul>
      </div>
    </nav>
  );
}
