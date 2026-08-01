import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home/Home";
import Explore from "./pages/Explore/Explore";
import Library from "./pages/Library/Library";
import Login from "./pages/Login/Login";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import Navbar from "./components/Navbar/Navbar";
import SearchResults from "./components/SearchResults/SearchResults";
import Chordify from "./pages/Chordify/Chordify";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Playlist from "./pages/Playlist/Playlist";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/library" element={<Library />} />
        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/chordify" element={<Chordify/>}/>
        <Route path="/playlist/:id"element={<Playlist />}
/>
      </Routes>
      <MusicPlayer />
      
    </>
    
  );
}

export default App;
