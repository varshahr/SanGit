import React, { useState, useEffect } from "react";

// Dummy data - later replace with backend fetch
const dummyRoom = {
  id: 1,
  name: "Lofi & Chill",
  songs: [
    {
      id: 1,
      title: "Chill Beats",
      artist: "Lofi King",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    {
      id: 2,
      title: "Evening Flow",
      artist: "DJ Calm",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    }
  ]
};

function Room() {
  const [room, setRoom] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    // Fetch room from backend later
    setRoom(dummyRoom);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">🎵 Room: {room?.name}</h1>

      {room?.songs?.length > 0 ? (
        <>
          <ul className="space-y-4">
            {room.songs.map((song) => (
              <li
                key={song.id}
                className="flex justify-between items-center bg-gray-100 p-4 rounded"
              >
                <div>
                  <p className="text-lg font-semibold">{song.title}</p>
                  <p className="text-sm text-gray-600">{song.artist}</p>
                </div>
                <button
                  onClick={() => setCurrentSong(song)}
                  className="bg-indigo-500 text-white px-4 py-1 rounded hover:bg-indigo-600"
                >
                  ▶ Play
                </button>
              </li>
            ))}
          </ul>

          {currentSong && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2">Now Playing:</h2>
              <p>{currentSong.title} - {currentSong.artist}</p>
              <audio controls src={currentSong.url} autoPlay className="w-full mt-2" />
            </div>
          )}
        </>
      ) : (
        <p className="text-gray-500 italic">🎧 Waiting for the music...</p>
      )}
    </div>
  );
}

export default Room;
