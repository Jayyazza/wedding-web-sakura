import { motion } from "framer-motion";

export default function Event() {
    return (
        <section
            className="
            relative
            py-24
            px-6

            bg-gradient-to-b
            from-pink-50
            via-white
            to-pink-100

            overflow-hidden
            "
        >
            {/* Sakura */}
            <div className="absolute top-20 left-10 text-7xl opacity-10">
                🌸
            </div>

            <div className="absolute bottom-20 right-10 text-7xl opacity-10">
                🌸
            </div>

            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">

                    <p
                        className="
                        uppercase
                        tracking-[5px]
                        text-pink-400
                        text-sm
                        "
                    >
                        Wedding Event
                    </p>

                    <h2
                        className="
                        wedding-font
                        text-5xl
                        md:text-7xl
                        text-pink-500
                        mt-4
                        "
                    >
                        Save Our Date
                    </h2>

                    <p
                        className="
                        text-gray-500
                        mt-4
                        "
                    >
                        Dengan memohon rahmat dan ridho Allah SWT,
                        kami mengundang Anda untuk hadir.
                    </p>

                </div>

                {/* Cards */}
                <div
                    className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    gap-8
                    "
                >

                    {/* Akad */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 50
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        whileHover={{
                            y: -10
                        }}
                        className="
                        bg-white/80
                        backdrop-blur-md

                        rounded-[30px]

                        p-8

                        shadow-xl

                        text-center
                        "
                    >
                        <div className="text-5xl mb-4">
                            💒
                        </div>

                        <h3
                            className="
                            text-3xl
                            font-bold
                            text-pink-500
                            "
                        >
                            Akad Nikah
                        </h3>

                        <p className="mt-5 text-gray-600">
                            Sabtu
                        </p>

                        <h4 className="text-4xl font-bold mt-2">
                            12
                        </h4>

                        <p className="text-gray-600">
                            Desember 2026
                        </p>

                        <div className="mt-6">
                            <p className="font-semibold">
                                08:00 WIB
                            </p>

                            <p className="text-gray-500 mt-2">
                                Gedung Sakura Ballroom
                            </p>
                        </div>
                    </motion.div>

                    {/* Resepsi */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 50
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            delay: 0.2
                        }}
                        whileHover={{
                            y: -10
                        }}
                        className="
                        bg-white/80
                        backdrop-blur-md

                        rounded-[30px]

                        p-8

                        shadow-xl

                        text-center
                        "
                    >
                        <div className="text-5xl mb-4">
                            🎉
                        </div>

                        <h3
                            className="
                            text-3xl
                            font-bold
                            text-pink-500
                            "
                        >
                            Resepsi
                        </h3>

                        <p className="mt-5 text-gray-600">
                            Sabtu
                        </p>

                        <h4 className="text-4xl font-bold mt-2">
                            12
                        </h4>

                        <p className="text-gray-600">
                            Desember 2026
                        </p>

                        <div className="mt-6">
                            <p className="font-semibold">
                                11:00 WIB
                            </p>

                            <p className="text-gray-500 mt-2">
                                Gedung Sakura Ballroom
                            </p>
                        </div>
                    </motion.div>

                </div>

                {/* Maps Button */}
                <div className="text-center mt-14">

                    <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noreferrer"
                        className="
                        inline-block

                        px-8
                        py-4

                        rounded-full

                        bg-pink-400
                        text-white

                        font-semibold

                        shadow-lg

                        hover:scale-105

                        transition-all
                        "
                    >
                        📍 Lihat Lokasi
                    </a>

                </div>

            </div>
        </section>
    );
}