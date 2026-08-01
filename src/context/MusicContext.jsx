import {
  createContext,
  useRef,
  useState,
  useEffect
} from "react";

import { songs } from "../data/song";

export const MusicContext = createContext();

export const MusicProvider = ({ children }) => {

  const audioRef = useRef(new Audio());

  const [queue, setQueue] = useState(songs);

  const [currentSong, setCurrentSong] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [shuffle, setShuffle] = useState(false);

  const [repeatMode, setRepeatMode] = useState("off");

  const [volume, setVolume] = useState(1);

  // PLAY SONG
  const playSong = (song) => {

    const index = queue.findIndex(
      (s) => s.id === song.id
    );

    if (index !== -1) {
      setCurrentIndex(index);
    }

    audioRef.current.src = song.audio;

    audioRef.current.play();

    setCurrentSong(song);

    setIsPlaying(true);

  };

  const changeVolume = (value) => {

  audioRef.current.volume = value;

  setVolume(value);

};
  // PLAY / PAUSE
  const togglePlay = () => {

    if (!currentSong) return;

    if (isPlaying) {

      audioRef.current.pause();

    } else {

      audioRef.current.play();

    }

    setIsPlaying((prev) => !prev);

  };

  // NEXT SONG
  const playNext = () => {

    if (queue.length === 0) return;

    if (shuffle) {

      const randomIndex = Math.floor(
        Math.random() * queue.length
      );

      playSong(queue[randomIndex]);

      return;

    }

    const nextIndex =
      (currentIndex + 1) % queue.length;

    playSong(queue[nextIndex]);

  };

  // PREVIOUS SONG
  const playPrevious = () => {

    if (queue.length === 0) return;

    const previousIndex =
      (currentIndex - 1 + queue.length) %
      queue.length;

    playSong(queue[previousIndex]);

  };

  // SHUFFLE
  const toggleShuffle = () => {

    setShuffle((prev) => !prev);

  };

  // REPEAT
  const toggleRepeat = () => {

    setRepeatMode((prev) => {

      if (prev === "off") return "all";

      if (prev === "all") return "one";

      return "off";

    });

  };

  // SEEK
  const seekSong = (time) => {

    audioRef.current.currentTime = time;

    setCurrentTime(time);

  };

  useEffect(() => {

    const audio = audioRef.current;
    
    audio.volume = volume;
    audio.ontimeupdate = () => {

      setCurrentTime(audio.currentTime);

    };

    audio.onloadedmetadata = () => {

      setDuration(audio.duration);

    };

    audio.onended = () => {

      // Repeat One
      if (repeatMode === "one") {

        audio.currentTime = 0;

        audio.play();

        return;

      }

      // Repeat All
      if (repeatMode === "all") {

        playNext();

        return;

      }

      // Repeat Off
      if (currentIndex < queue.length - 1) {

        playNext();

      } else {

        setIsPlaying(false);

      }

    };

    return () => {

      audio.ontimeupdate = null;

      audio.onloadedmetadata = null;

      audio.onended = null;

    };

  }, [currentSong, currentIndex, queue, shuffle, repeatMode]);

  return (

    <MusicContext.Provider

     value={{

    currentSong,
    isPlaying,

    currentTime,
    duration,

    playSong,
    togglePlay,

    seekSong,

    playNext,
    playPrevious,

    shuffle,
    toggleShuffle,

    repeatMode,
    toggleRepeat,

    queue,
    setQueue,

    currentIndex,

    volume,
changeVolume,

    audioRef

}}

    >

      {children}

    </MusicContext.Provider>

  );

};