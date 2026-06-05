import { useEffect, useRef, useState } from "react";
import music from "../assets/music/sabilulungan.mp3";

export default function MusicPlayer({ opened }) {

    const audioRef = useRef(null);

    const [playing, setPlaying] = useState(false);

    useEffect(() => {

        if (opened && audioRef.current) {

            audioRef.current.play();

            setPlaying(true);
        }

    }, [opened]);

    const toggleMusic = () => {

        if (!audioRef.current) return;

        if (playing) {

            audioRef.current.pause();

        } else {

            audioRef.current.play();

        }

        setPlaying(!playing);
    };

    return (
        <>
            <audio
                ref={audioRef}
                loop
            >
                <source
                    src={music}
                    type="audio/mpeg"
                />
            </audio>

            <button
                onClick={toggleMusic}
                className={`
                    fixed
                    bottom-6
                    right-6

                    z-[999]

                    w-14
                    h-14

                    rounded-full

                    bg-pink-400
                    text-white

                    shadow-xl

                    flex
                    justify-center
                    items-center

                    hover:scale-110

                    transition-all

                    ${playing ? "animate-spin" : ""}
                    `}
            >
                {playing ? "🎵" : "▶️"}
            </button>
        </>
    );
}