import { motion } from "framer-motion";

import bride from "../assets/hinata.jpeg";
import groom from "../assets/naruto.jpeg";

export default function Couple() {
    return (
        <section
            className="
            relative
            py-24
            px-6

            bg-gradient-to-b
            from-pink-100
            via-white
            to-pink-50
            "
        >
            {/* Sakura Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                <div
                    className="
    absolute
    top-20
    left-5
    text-7xl
    opacity-10
    rotate-12
    "
                >
                    🌸
                </div>

                <div
                    className="
    absolute
    top-40
    right-10
    text-8xl
    opacity-10
    -rotate-12
    "
                >
                    🌸
                </div>

                <div
                    className="
    absolute
    bottom-20
    left-10
    text-6xl
    opacity-10
    "
                >
                    🌸
                </div>

                <div
                    className="
    absolute
    bottom-40
    right-5
    text-7xl
    opacity-10
    "
                >
                    🌸
                </div>

            </div>
            <div className="relative z-10 max-w-6xl mx-auto">

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-pink-400 tracking-[5px] uppercase text-sm">
                        Bride & Groom
                    </p>

                    <h2
                        className="
                        wedding-font
                        text-5xl
                        md:text-7xl
                        text-pink-500
                        mt-3
                        "
                    >
                        The Happy Couple
                    </h2>
                </motion.div>

                {/* Cards */}
                <div
                    className="
                    grid
                    grid-cols-1
                    lg:grid-cols-[1fr_auto_1fr]
                    gap-10
                    items-center
                    "
                >

                    {/* Bride */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="
                        bg-white/70
                        backdrop-blur-md

                        rounded-[30px]

                        p-8

                        shadow-xl

                        hover:-translate-y-2
                        hover:shadow-2xl

                        transition-all
                        duration-300

                        text-center
                        "
                    >
                        <img
                            src={bride}
                            alt="Bride"
                            className="
                            w-56
                            h-56

                            object-cover

                            rounded-full

                            border-8
                            border-pink-100

                            mx-auto
                            "
                        />

                        <h3
                            className="
                            wedding-font
                            text-5xl
                            text-pink-500
                            mt-6
                            "
                        >
                            Hinata Hyuga
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Putri dari
                        </p>

                        <p className="font-semibold mt-2">
                            Bapak Hiashi Hyuga
                        </p>

                        <p className="font-semibold">
                            & Ibu Hyuga
                        </p>

                        <p
                            className="
                            mt-5
                            text-gray-600
                            leading-relaxed
                            "
                        >
                            Seorang wanita yang lembut,
                            penyayang, dan selalu membawa
                            ketenangan dalam setiap langkah.
                        </p>
                    </motion.div>

                    {/* Heart */}
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            type: "spring",
                            stiffness: 120
                        }}
                        className="
  flex
  justify-center
  items-center
  "
                    >
                        <div
                            className="
    w-24
    h-24

    rounded-full

    bg-white

    shadow-xl

    border-4
    border-pink-100

    flex
    items-center
    justify-center

    text-4xl
    "
                        >
                            ❤️
                        </div>
                    </motion.div>

                    {/* Groom */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="
                        bg-white/70
                        backdrop-blur-md

                        rounded-[30px]

                        p-8

                        shadow-xl

                        hover:-translate-y-2
                        hover:shadow-2xl

                        transition-all
                        duration-300

                        text-center
                        "
                    >
                        <img
                            src={groom}
                            alt="Groom"
                            className="
                            w-56
                            h-56

                            object-cover

                            rounded-full

                            border-8
                            border-pink-100

                            mx-auto
                            "
                        />

                        <h3
                            className="
                            wedding-font
                            text-5xl
                            text-pink-500
                            mt-6
                            "
                        >
                            Naruto Uzumaki
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Putra dari
                        </p>

                        <p className="font-semibold mt-2">
                            Minato Namikaze
                        </p>

                        <p className="font-semibold">
                            & Kushina Uzumaki
                        </p>

                        <p
                            className="
                            mt-5
                            text-gray-600
                            leading-relaxed
                            "
                        >
                            Seorang pria yang penuh semangat,
                            setia, dan siap menjalani
                            kehidupan bersama selamanya.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}