import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Browse from './pages/Browse';
import AnimeDetail from './pages/AnimeDetail';
import Watch from './pages/Watch';
import Search from './pages/Search';
import Genre from './pages/Genre';
import Schedule from './pages/Schedule';
import AZList from './pages/AZList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse/:category" element={<Browse />} />
            <Route path="/anime/:id" element={<AnimeDetail />} />
            <Route path="/watch/:animeId/*" element={<Watch />} />
            <Route path="/search" element={<Search />} />
            <Route path="/genres" element={<Genre />} />
            <Route path="/genre/:genre" element={<Genre />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/az-list" element={<AZList />} />
            <Route path="/az-list/:letter" element={<AZList />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
