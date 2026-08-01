import { createContext, useState, useEffect } from "react";

export const RecentContext = createContext();

const RecentProvider = ({ children }) => {

    const [recentSongs, setRecentSongs] = useState(() => {
        const saved = localStorage.getItem("recentSongs");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(
            "recentSongs",
            JSON.stringify(recentSongs)
        );
    }, [recentSongs]);

    const addRecentSong = (song) => {

        const filtered = recentSongs.filter(
            (item) => item.id !== song.id
        );

        setRecentSongs([
            song,
            ...filtered
        ].slice(0,10));   // keep only latest 10 songs
    };

    return (
        <RecentContext.Provider
            value={{
                recentSongs,
                addRecentSong
            }}
        >
            {children}
        </RecentContext.Provider>
    );
};

export default RecentProvider;