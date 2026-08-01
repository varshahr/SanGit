import { createContext, useState, useEffect } from "react";

export const PlaylistContext = createContext();

const PlaylistProvider = ({ children }) => {

    const [playlists, setPlaylists] = useState(() => {
        const saved = localStorage.getItem("playlists");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(
            "playlists",
            JSON.stringify(playlists)
        );
    }, [playlists]);

    const createPlaylist = (name) => {

        if (!name.trim()) return;

        const exists = playlists.some(
            playlist =>
                playlist.name.toLowerCase() === name.toLowerCase()
        );

        if (exists) return;

        setPlaylists([
            ...playlists,
            {
                id: Date.now(),
                name,
                songs: []
            }
        ]);
    };

  const addSongToPlaylist = (playlistId, song) => {

    console.log("Function called");
    console.log("Playlist ID:", playlistId);
    console.log("Song:", song);

    setPlaylists((prevPlaylists) => {

        console.log("Previous Playlists:", prevPlaylists);

        const updated = prevPlaylists.map((playlist) => {

            console.log("Checking playlist:", playlist.id);

            if (playlist.id !== playlistId)
                return playlist;

            console.log("✅ Matched Playlist:", playlist.name);

            const exists = playlist.songs.some(
                (s) => s.id === song.id
            );

            if (exists) {
                console.log("Song already exists");
                return playlist;
            }

            console.log("Adding song...");

            return {
                ...playlist,
                songs: [...playlist.songs, song]
            };

        });

        console.log("Updated Playlists:", updated);

        return updated;
    });

};
    const removeSongFromPlaylist = (playlistId, songId) => {

    setPlaylists(
        playlists.map((playlist) => {

            if (playlist.id !== playlistId)
                return playlist;

            return {
                ...playlist,
                songs: playlist.songs.filter(
                    song => song.id !== songId
                )
            };

        })
    );

};

    return (
        <PlaylistContext.Provider
            value={{
                playlists,
                createPlaylist,
                addSongToPlaylist,
                 removeSongFromPlaylist
            }}
        >
            {children}
        </PlaylistContext.Provider>
    );
};

export default PlaylistProvider;