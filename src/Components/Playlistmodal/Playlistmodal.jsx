import "./PlaylistModal.css";
import { useContext } from "react";
import { PlaylistContext } from "../../context/PlaylistContext";

const PlaylistModal = ({
    song,
    onClose
}) => {

    const {
        playlists,
        addSongToPlaylist
    } = useContext(PlaylistContext);

    return (

        <div
            className="playlist-modal-overlay"
            onClick={onClose}
        >

            <div
                className="playlist-modal"
                onClick={(e)=>e.stopPropagation()}
            >

                <h2>Select Playlist</h2>

                {
                    playlists.length===0 ?

                    <p>No playlists found.</p>

                    :

                    playlists.map((playlist)=>(

                        <button

                            key={playlist.id}

                            className="playlist-item"

                         onClick={() => {

    console.log("Clicked playlist:", playlist);

    addSongToPlaylist(
        playlist.id,
        song
    );

    onClose();

}}

                        >

                            🎵 {playlist.name}

                        </button>

                    ))

                }

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    Cancel
                </button>

            </div>

        </div>

    );

};

export default PlaylistModal;