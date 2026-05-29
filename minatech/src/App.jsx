import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importe o seu Navbar (ajuste o caminho se o Navbar estiver em outra pasta)
import Navbar from './navbar'; 

// Importe as suas páginas
import QuemSomos from './paginas/quemsomos';
import OSCS from './paginas/oscs';
import Inscricao from './paginas/inscricao';
import Programacao from './paginas/programacao';
import Faq from './paginas/faq';
import Contato from './paginas/contato';

export default function App() {
  return (
    <BrowserRouter>
      {/* O Navbar fica aqui em cima para aparecer em todas as telas */}
      <Navbar />

      {/* Aqui definimos qual página carrega em qual caminho da URL */}
      <Routes>
        <Route path="/" element={<QuemSomos />} />
        <Route path="/inscricao" element={<Inscricao />} />
        <Route path="/oscs" element={<OSCS />} />
        <Route path="/programacao" element={<Programacao />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </BrowserRouter>
  );
}