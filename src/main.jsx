import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { MusicProvider } from "./context/MusicContext";
import FavoriteProvider from "./context/FavoriteContext";
import "./styles/variables.css";
import RecentProvider from "./context/RecentContext";
import PlaylistProvider from "./context/PlaylistContext";
ReactDOM.createRoot(document.getElementById("root")).render(
  <MusicProvider>
  <FavoriteProvider>
    <RecentProvider>
      <PlaylistProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PlaylistProvider>
    </RecentProvider>
  </FavoriteProvider>
</MusicProvider>
);