import "./Playlist.css";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { PlaylistContext } from "../../context/PlaylistContext";
import { MusicContext } from "../../context/MusicContext";
import SongCard from "../../Components/SongCards/SongCard";

const Playlist = () => {

    const { id } = useParams();

   const {
    playlists,
    removeSongFromPlaylist
} = useContext(PlaylistContext);

const {
    playSong,
    setQueue
} = useContext(MusicContext);

    const playlist = playlists.find(
        (p) => p.id === Number(id)
    );

    if (!playlist) {
        return (
            <div className="playlist-page">
                <h2>Playlist not found.</h2>
            </div>
        );
    }

    return (

        <div className="playlist-page">

            <h1>{playlist.name}</h1>

            <p>{playlist.songs.length} Songs</p>

            <button
    className="play-all-btn"
    onClick={() => {

        if (playlist.songs.length === 0) return;

        setQueue(playlist.songs);

        playSong(playlist.songs[0]);

    }}
>
    ▶ Play All
</button>

            <div className="songs-list">

                {
                    playlist.songs.length === 0 ?

                        <p>No songs added yet.</p>

                        :

                       playlist.songs.map((song) => (

    <div
        className="playlist-song"
        key={song.id}
    >

        <SongCard song={song} />

        <button
            className="remove-song-btn"
            onClick={() =>
                removeSongFromPlaylist(
                    playlist.id,
                    song.id
                )
            }
        >
            🗑 Remove
        </button>

    </div>

))

                }

            </div>

        </div>

    );

};

export default Playlist;