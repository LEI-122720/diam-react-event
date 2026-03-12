import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import ContadorEvento from "./components/ContadorEvento.jsx";
import SlideshowSection from "./components/SlideshowSection.jsx";
import LocalHora from "./components/LocalHora.jsx";
import AgendaEvento from "./components/AgendaEvento.jsx";
import Dresscode from "./components/Dresscode.jsx";
import Precos from "./components/Precos.jsx";
import Artistas from "./components/Artistas.jsx";
import InfoAdicional from "./components/InfoAdicional.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="app" id="home">
      <Header />
      <Navbar />

      <main>
        <ContadorEvento />
        <SlideshowSection />
        <LocalHora />
        <AgendaEvento />
        <Dresscode />
        <Precos />
        <Artistas />
        <InfoAdicional />
      </main>

      <Footer />
    </div>
  );
}

export default App;
