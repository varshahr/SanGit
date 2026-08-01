import { createContext, useState, useEffect } from "react";

export const FavoriteContext = createContext();

const FavoriteProvider = ({ children }) => {

    // Load favorites from localStorage when the app starts
    const [favorites, setFavorites] = useState(() => {
        const storedFavorites = localStorage.getItem("favorites");
        return storedFavorites ? JSON.parse(storedFavorites) : [];
    });

    // Save favorites whenever they change
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (song) => {

        const exists = favorites.some(
            (fav) => fav.id === song.id
        );

        if (exists) {
            setFavorites(
                favorites.filter((fav) => fav.id !== song.id)
            );
        } else {
            setFavorites([...favorites, song]);
        }
    };

    const isFavorite = (id) => {
        return favorites.some((song) => song.id === id);
    };

    return (
        <FavoriteContext.Provider
            value={{
                favorites,
                toggleFavorite,
                isFavorite
            }}
        >
            {children}
        </FavoriteContext.Provider>
    );
};

export default FavoriteProvider;