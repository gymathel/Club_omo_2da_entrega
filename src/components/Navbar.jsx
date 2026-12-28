import CartWidget from "./CartWidget";
import logoOmo from "../assets/logo-club-omo.png";

function Navbar() {
  const categories = ["Álbumes", "Lightsticks", "Photocards", "Indumentaria"];

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <img src={logoOmo} alt="Logo Tienda Club OMO" className="navbar-logo" />
        <span>Tienda Club OMO</span>
      </div>

      <nav className="navbar-categories">
        {categories.map((category) => (
          <a key={category} href={`#${category.toLowerCase()}`}>
            {category}
          </a>
        ))}
      </nav>

      <div className="navbar-actions">
        <a
          href="https://www.instagram.com/club_omo/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-link"
        >
          Instagram
        </a>
        <CartWidget />
      </div>
    </header>
  );
}

export default Navbar;