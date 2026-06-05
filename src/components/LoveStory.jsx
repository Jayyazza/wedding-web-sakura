import { motion } from "framer-motion";

const stories = [
    {
        year: "2021",
        title: "Pertama Bertemu",
        desc: "Awal pertemuan yang tidak disengaja, namun menjadi awal dari perjalanan panjang kami."
    },
    {
        year: "2023",
        title: "Menjalin Hubungan",
        desc: "Seiring waktu, kami semakin mengenal satu sama lain dan memutuskan untuk bersama."
    },
    {
        year: "2025",
        title: "Lamaran",
        desc: "Dengan restu keluarga, kami memutuskan untuk melangkah ke tahap yang lebih serius."
    },
    {
        year: "2026",
        title: "Menikah",
        desc: "Hari yang kami nantikan akhirnya tiba, mengikat janji suci dalam pernikahan."
    }
];

export default function LoveStory() {
    return (
        <section
            className="
            py-24
            px-6

            bg-gradient-to-b
            from-pink-100
            via-white
            to-pink-50
            "
        >
            <div className="max-w-4xl mx-auto">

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
                        Journey of Love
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
                        Our Love Story
                    </h2>
                    <p
                        className="
    text-gray-500
    mt-4

    max-w-xl
    mx-auto
    "
                    >
                        Setiap perjalanan memiliki cerita.
                        Dan inilah kisah kami,
                        dari pertemuan pertama hingga
                        hari bahagia yang akan datang.
                    </p>
                </div>


                <div className="absolute top-20 right-0 text-7xl opacity-10">
                    🌸
                </div>

                <div className="absolute bottom-20 left-0 text-6xl opacity-10">
                    🌸
                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Garis Tengah */}
                    <motion.div
                        initial={{
                            height: 0
                        }}
                        whileInView={{
                            height: "100%"
                        }}
                        viewport={{
                            once: true
                        }}
                        transition={{
                            duration: 2
                        }}
                        className="
    hidden md:block

    absolute

    left-1/2
    top-0

    -translate-x-1/2

    w-[4px]

    bg-gradient-to-b
    from-pink-200
    via-pink-400
    to-pink-200

    rounded-full
    "
                    />

                    {stories.map((story, index) => (

                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                y: 80
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true,
                                amount: 0.3
                            }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.2
                            }}
                            className={`
            relative
            mb-14

            flex

            ${index % 2 === 0
                                    ? "justify-start"
                                    : "justify-end"
                                }
        `}
                        >

                            <div
                                className="
            w-full
            md:w-[45%]
            "
                            >

                                <motion.div
                                    whileHover={{
                                        y: -10,
                                        scale: 1.02
                                    }}
                                    className="
                bg-white/80
                backdrop-blur-md

                rounded-[30px]

                shadow-xl

                p-6

                border
                border-pink-100
                "
                                >

                                    <div
                                        className="
                    flex
                    items-center
                    gap-3
                    "
                                    >

                                        <motion.div
                                            animate={{
                                                scale: [1, 1.2, 1]
                                            }}
                                            transition={{
                                                repeat: Infinity,
                                                duration: 2
                                            }}
                                            className="
                        w-12
                        h-12

                        rounded-full

                        bg-pink-400

                        flex
                        justify-center
                        items-center

                        text-white
                        "
                                        >
                                            ❤
                                        </motion.div>

                                        <span
                                            className="
                        text-pink-500
                        font-bold
                        text-xl
                        "
                                        >
                                            {story.year}
                                        </span>

                                    </div>

                                    <h3
                                        className="
                    text-2xl
                    font-semibold
                    mt-4
                    "
                                    >
                                        {story.title}
                                    </h3>

                                    <p
                                        className="
                    mt-3
                    text-gray-600
                    leading-relaxed
                    "
                                    >
                                        {story.desc}
                                    </p>

                                </motion.div>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>
        </section>
    );
}