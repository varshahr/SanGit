import "./Library.css";
import { useContext, useState } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";
import { RecentContext } from "../../context/RecentContext";
import { PlaylistContext } from "../../context/PlaylistContext";
import SongCard from "../../Components/SongCards/SongCard";
import { useNavigate } from "react-router-dom";
const Library = () => {

    const { favorites } = useContext(FavoriteContext);
    const { recentSongs } = useContext(RecentContext);
    const { playlists, createPlaylist } = useContext(PlaylistContext);
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [playlistName, setPlaylistName] = useState("");

    const handleCreatePlaylist = () => {
        if (!playlistName.trim()) return;

        createPlaylist(playlistName);
        setPlaylistName("");
        setShowModal(false);
    };

    return (
        <div className="library">

            <h1>Your Library</h1>

            {/* Favorite Songs */}

            <section className="library-section">

                <h2>❤️ Favorite Songs</h2>

                <div className="songs-list">

                    {favorites.length === 0 ? (
                        <p>No favorite songs yet.</p>
                    ) : (
                        favorites.map((song) => (
                            <SongCard
                                key={song.id}
                                song={song}
                            />
                        ))
                    )}

                </div>

            </section>

            {/* Recently Played */}

            <section className="library-section">

                <h2>🕒 Recently Played</h2>

                <div className="songs-list">

                    {recentSongs.length === 0 ? (
                        <p>No recently played songs.</p>
                    ) : (
                        recentSongs.map((song) => (
                            <SongCard
                                key={song.id}
                                song={song}
                            />
                        ))
                    )}

                </div>

            </section>

            {/* Playlists */}

            <section className="library-section">

                <div className="playlist-header">

                    <h2>🎵 Playlists</h2>

                    <button
                        className="create-playlist-btn"
                        onClick={() => setShowModal(true)}
                    >
                        + Create Playlist
                    </button>

                </div>

                <div className="playlist-list">

                    {playlists.length === 0 ? (
                        <p>No playlists created yet.</p>
                    ) : (
                        playlists.map((playlist) => (

                           <div
    className="playlist-card"
    key={playlist.id}
    onClick={() =>
        navigate(`/playlist/${playlist.id}`)
    }
>

                                <h3>{playlist.name}</h3>

                                <p>{playlist.songs.length} songs</p>

                            </div>

                        ))
                    )}

                </div>

            </section>

            {/* Create Playlist Modal */}

            {showModal && (

                <div className="modal-overlay">

                    <div className="playlist-modal">

                        <h2>Create Playlist</h2>

                        <input
                            type="text"
                            placeholder="Enter playlist name"
                            value={playlistName}
                            onChange={(e) =>
                                setPlaylistName(e.target.value)
                            }
                        />

                        <div className="modal-buttons">

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setPlaylistName("");
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleCreatePlaylist}
                            >
                                Create
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Library;