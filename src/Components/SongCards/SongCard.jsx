import "./SongCard.css";
import {
  FaPlay,
  FaHeart,
  FaRegHeart,
  FaEllipsisV,
} from "react-icons/fa";

import { useContext, useState } from "react";

import { MusicContext } from "../../context/MusicContext";
import { FavoriteContext } from "../../context/FavoriteContext";
import { RecentContext } from "../../context/RecentContext";

import PlaylistModal from "../PlaylistModal/PlaylistModal";

const SongCard = ({ song }) => {

  const { playSong } = useContext(MusicContext);

  const { toggleFavorite, isFavorite } =
    useContext(FavoriteContext);

  const { addRecentSong } =
    useContext(RecentContext);

  const [showMenu, setShowMenu] = useState(false);

  const [showPlaylistModal, setShowPlaylistModal] =
    useState(false);

  return (

    <div className="song-card">

      <div className="image-container">

        <button
          className="menu-btn"
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
        >
          <FaEllipsisV />
        </button>

        {showMenu && (

          <div className="song-menu">

            <button
              onClick={() => {
                toggleFavorite(song);
                setShowMenu(false);
              }}
            >
              {isFavorite(song.id)
                ? "💔 Remove Favorite"
                : "❤️ Add Favorite"}
            </button>

            <button
              onClick={() => {
                setShowPlaylistModal(true);
                setShowMenu(false);
              }}
            >
              ➕ Add to Playlist
            </button>

            <button>
              📤 Share
            </button>

          </div>

        )}

        <img
          src={song.image}
          alt={song.title}
          className="song-image"
        />

        <button
          className="play-overlay"
          onClick={() => {
            playSong(song);
            addRecentSong(song);
          }}
        >
          <FaPlay />
        </button>

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(song)}
        >
          {isFavorite(song.id)
            ? <FaHeart />
            : <FaRegHeart />}
        </button>

      </div>

      <div className="song-info">

        <h3>{song.title}</h3>

        <p>{song.artist}</p>

        <div className="song-footer">

          <span>{song.genre}</span>

          <span>{song.duration}</span>

        </div>

      </div>

      {showPlaylistModal && (

        <PlaylistModal
          song={song}
          onClose={() => setShowPlaylistModal(false)}
        />

      )}

    </div>

  );

};

export default SongCard;