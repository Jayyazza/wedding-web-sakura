import { motion } from "framer-motion";
import couple from "../assets/naruhina.jpeg";

export default function Hero() {
    return (
        <section
            className="
            relative
            min-h-screen
            overflow-hidden

            bg-gradient-to-b
            from-pink-50
            via-rose-50
            to-pink-100

            px-6
            py-20
            "
        >
            {/* Ornamen */}
            <div className="absolute top-10 left-5 text-5xl opacity-20">
                🌸
            </div>

            <div className="absolute bottom-10 right-5 text-5xl opacity-20">
                🌸
            </div>

            <div
                className="
                max-w-5xl
                mx-auto
                text-center
                "
            >
                {/* Wedding Invitation */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="
                    uppercase
                    tracking-[6px]
                    text-pink-400
                    text-sm
                    "
                >
                    Wedding Invitation
                </motion.p>

                {/* Nama */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="mt-6"
                >
                    <h1
                        className="
                        wedding-font
                        text-6xl
                        md:text-8xl
                        text-pink-500
                        "
                    >
                        Naru
                    </h1>

                    <p
                        className="
                        text-3xl
                        md:text-4xl
                        text-pink-300
                        my-2
                        "
                    >
                        ♡
                    </p>

                    <h1
                        className="
                        wedding-font
                        text-6xl
                        md:text-8xl
                        text-pink-500
                        "
                    >
                        Hina
                    </h1>
                </motion.div>

                {/* Foto */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="mt-10"
                >
                    <img
                        src={couple}
                        alt="Couple"
                        className="
                        w-80
                        h-80
                        md:w-[420px]
                        md:h-[420px]

                        object-cover

                        rounded-full

                        border-[10px]
                        border-white

                        shadow-[0_20px_60px_rgba(0,0,0,0.15)]

                        mx-auto
                        "
                    />
                </motion.div>

                {/* Quote */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="
                    mt-10

                    text-gray-600

                    text-lg
                    md:text-xl

                    italic

                    max-w-xl
                    mx-auto
                    "
                >
                    "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu 
                    dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, 
                    dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, 
                    pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.
                </motion.p>
                <p
                    className="
                    mt-2
                    text-gray-500
                    "
                >
                    QS. Ar-Rum : 21
                </p>

                {/* Save The Date */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-10"
                >
                    <div
                        className="
                        inline-block

                        px-6
                        py-3

                        rounded-full

                        bg-pink-100

                        text-pink-500

                        font-semibold
                        "
                    >
                        🌸 Save The Date 🌸
                    </div>

                    <h2
                        className="
                        mt-5

                        text-3xl
                        md:text-5xl

                        font-bold

                        text-pink-500
                        "
                    >
                        12 Desember 2026
                    </h2>
                </motion.div>

                {/* Scroll */}
                <motion.div
                    animate={{
                        y: [0, 10, 0]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.5
                    }}
                    className="mt-16"
                >
                    <p className="text-gray-400 text-sm">
                        Scroll ke bawah
                    </p>

                    <div className="text-2xl text-pink-400">
                        ↓
                    </div>
                </motion.div>
            </div>
        </section>
    );
}