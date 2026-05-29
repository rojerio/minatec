import { Link } from 'react-router-dom';
import './App.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo na Esquerda */}
      <div className="navbar-logo">
        <Link to="/">SuaLogo</Link>
      </div>

      {/* Links de Navegação na Direita */}
      <div className="navbar-links">
        <Link to="/" className="nav-link">Quem Somos</Link>
        <Link to="/oscs" className="nav-link">OSCS</Link>
        <Link to="/inscricao" className="nav-link">Inscrição</Link>
        <Link to="/programacao" className="nav-link">Programação</Link>
        <Link to="/faq" className="nav-link">FAQ</Link>
        <Link to="/contato" className="nav-link">Contato</Link>
      </div>
    </nav>
  );
}