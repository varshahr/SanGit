import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Explore.css";
import SongCard from "../../Components/SongCards/SongCard";
import SearchBar from "../../Components/SearchBar/SearchBar";
import { songs } from "../../data/song";
const Explore = () => {
  const [searchParams] = useSearchParams();

const globalSearch = searchParams.get("search") || "";
  const [moodSongs, setMoodSongs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Songs grouped by mood
  
const allSongs=songs;
  const moods = [
    { mood: "Happy", img: "/images/h.jpg" },
    { mood: "Lost", img: "/images/lost.jpg" },
    { mood: "Alone", img: "/images/alone.jpg" },
    { mood: "Romantic", img: "/images/romantic.jpg" },
    { mood: "Dance", img: "/images/dance.jpg" },
  ];

const handleMoodClick = (mood) => {

  setMoodSongs(

    songs.filter(
      song => song.mood === mood
    )

  );

};
        
const songsToSearch =
  searchTerm || globalSearch
    ? allSongs
    : moodSongs;

  const search = (searchTerm || globalSearch).trim().toLowerCase();
let filteredSongs;

if (search === "") {
  filteredSongs = songsToSearch;
} else {
  filteredSongs = songsToSearch.filter((song) => (
    song.title.toLowerCase().includes(search) ||
    song.artist.toLowerCase().includes(search) ||
    song.genre.toLowerCase().includes(search)
  ));
}


  return (
    <div className="explore-container">

      <div className="explore-header">
        <h2>Discover New Music</h2>
        <p>Explore songs based on your mood.</p>
      </div>

      
      <section className="mood-section">
        <h2>💖 What's your mood today?</h2>

        <div className="mood-grid">
          {moods.map((m) => (
            <div
              key={m.mood}
              className="mood-item"
              onClick={() => handleMoodClick(m.mood)}
            >
              <img src={m.img} alt={m.mood} />
              <p>{m.mood}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="songs-section">
        <h3>Recommended Songs</h3>

        <div className="songs-list">
          {!search && moodSongs.length === 0 ? (

  <p>Select a mood or search for a song.</p>

) : filteredSongs.length === 0 ? (

  <p>No songs found.</p>

) : (

  filteredSongs.map((song) => (
    <SongCard
      key={song.id}
      song={song}
    />
  ))

)}
        </div>
      </section>

    </div>
  );
};

export default Explore;