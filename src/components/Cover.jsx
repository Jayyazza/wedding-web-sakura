import { motion } from "framer-motion";
import SakuraRain from "./SakuraRain";
import background from "../assets/konoha.jpeg";

export default function Cover({ onOpen }) {
    return (
        <motion.section
            initial={{
                opacity: 1
            }}
            exit={{
                opacity: 0,
                scale: 1.1,
                filter: "blur(10px)"
            }}
            transition={{
                duration: 0.8
            }}
            className="
        relative
        h-screen
        flex
        justify-center
        items-center
        overflow-hidden
        "
        >
            {/* Background */}
            <div
                className="
                    absolute
                    inset-0
                    bg-cover
                    bg-center
                    scale-110
                    "
                style={{
                    backgroundImage: `url(${background})`
                }}
            />

            {/* Sakura */}
            <SakuraRain />

            {/* Overlay */}
            <div
                className="
                absolute
                inset-0
                bg-gradient-to-b
                from-black/30
                via-black/40
                to-black/60
                "
            />

            {/* Content */}
            <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.9,
                    y: 50
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -10, 0]
                }}
                transition={{
                    opacity: {
                        duration: 1.2
                    },
                    scale: {
                        duration: 1.2
                    },
                    y: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
                className="
                relative
                z-20
                text-center

                backdrop-blur-xl
                bg-white/10

                border
                border-white/20

                shadow-2xl

                rounded-[32px]

                px-8
                py-10

                text-white

                w-[90%]
                max-w-md
                "
            >
                <p
                    className="
                    uppercase
                    tracking-[5px]
                    text-xs
                    md:text-sm
                    text-pink-100
                    "
                >
                    The Wedding Of
                </p>

                <div className="my-5">
                    <h1
                        className="
                        font-['Great_Vibes']
                        text-7xl
                        md:text-8xl
                        "
                    >
                        Naru
                    </h1>

                    <p
                        className="
                        text-3xl
                        text-pink-200
                        "
                    >
                        &
                    </p>

                    <h1
                        className="
                        font-['Great_Vibes']
                        text-7xl
                        md:text-8xl
                        "
                    >
                        Hina
                    </h1>
                </div>

                <p
                    className="
                    text-sm
                    md:text-base
                    text-pink-100
                    mb-6
                    "
                >
                    12 Desember 2026
                </p>

                <div
                    className="
                    border-t
                    border-white/20
                    pt-5
                    mb-6
                    "
                >
                    <p className="text-sm text-gray-200">
                        Kepada Yth.
                    </p>

                    <h3
                        className="
                        mt-2
                        font-semibold
                        text-lg
                        "
                    >
                        Bapak / Ibu / Saudara/i
                    </h3>
                </div>

                <button
                    onClick={onOpen}
                    className="
                        px-8
                        py-3
                        rounded-full
                        bg-pink-300
                        text-gray-800
                        font-semibold
                        transition-all
                        duration-300
                        hover:scale-105
                        hover:shadow-[0_0_30px_rgba(255,192,203,0.8)]
                        active:scale-95
                        "
                >
                    💌 Buka Undangan
                </button>
            </motion.div>
        </motion.section>
    );
}