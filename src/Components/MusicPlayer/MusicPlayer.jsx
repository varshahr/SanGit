import "./MusicPlayer.css";
import {
  FaPlay,
  FaPause,
  FaForward,
  FaBackward,
  FaRandom,
    FaRedoAlt,
    FaVolumeUp,
  FaVolumeMute
} from "react-icons/fa";

import { useContext } from "react";
import { MusicContext } from "../../context/MusicContext";

function MusicPlayer() {
const {
    currentSong,
    isPlaying,

    togglePlay,

    playNext,
    playPrevious,

    currentTime,
    duration,
    seekSong,

    shuffle,
    toggleShuffle,

    repeatMode,
    toggleRepeat,
     volume,
    changeVolume

} = useContext(MusicContext);
    if(!currentSong){

        return null;

    }

    return(

        <div className="music-player">

            <div className="player-left">

                <img
                    src={currentSong.image}
                    alt={currentSong.title}
                />

                <div>

                    <h4>{currentSong.title}</h4>

                    <p>{currentSong.artist}</p>

                </div>

            </div>

            <div className="player-center">

                <div className="controls">
                    <button
  onClick={toggleShuffle}
  className={shuffle ? "active-control" : ""}
>
  <FaRandom />
</button>

<button
  onClick={toggleRepeat}
  className={repeatMode !== "off" ? "active-control" : ""}
>
  < FaRedoAlt />
</button>
                    <button onClick={playPrevious}>
                        <FaBackward/>
                    </button>

                    <button
                        className="play-btn"
                        onClick={togglePlay}
                    >

                        {
                            isPlaying
                            ?
                            <FaPause/>
                            :
                            <FaPlay/>
                        }

                    </button>
                    <button
className={
    shuffle
    ? "active-control"
    : ""
}
onClick={toggleShuffle}
>

<FaRandom/>

</button>


                    <button  onClick={playNext}>
                        <FaForward/>
                    </button>

                </div>
                <div className="progress-container">

    <span>

        {Math.floor(currentTime / 60)}:
        {String(Math.floor(currentTime % 60)).padStart(2, "0")}

    </span>

    <input

        type="range"

        min="0"

        max={duration || 0}

        value={currentTime}

        onChange={(e)=>seekSong(Number(e.target.value))}

    />

    <span>

        {Math.floor(duration / 60)}:
        {String(Math.floor(duration % 60)).padStart(2, "0")}

    </span>

</div>

            </div>
<div className="volume-container">

    {
        volume === 0
        ?
        <FaVolumeMute/>
        :
        <FaVolumeUp/>
    }

    <input

        type="range"

        min="0"

        max="1"

        step="0.01"

        value={volume}

        onChange={(e)=>
            changeVolume(
                Number(e.target.value)
            )
        }

    />

</div>
            

        </div>
        

    );

}

export default MusicPlayer;