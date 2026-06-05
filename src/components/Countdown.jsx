import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Countdown() {

    const weddingDate = new Date(
        "2026-12-12T08:00:00"
    ).getTime();

    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {

        const timer = setInterval(() => {

            const now = new Date().getTime();

            const distance = weddingDate - now;

            setTimeLeft({
                days: Math.floor(
                    distance / (1000 * 60 * 60 * 24)
                ),
                hours: Math.floor(
                    (distance % (1000 * 60 * 60 * 24))
                    /
                    (1000 * 60 * 60)
                ),
                minutes: Math.floor(
                    (distance % (1000 * 60 * 60))
                    /
                    (1000 * 60)
                ),
                seconds: Math.floor(
                    (distance % (1000 * 60))
                    /
                    1000
                ),
            });

        }, 1000);

        return () => clearInterval(timer);

    }, [weddingDate]);

    const boxStyle = `
        bg-white/80
        backdrop-blur-md
        rounded-3xl
        shadow-xl
        p-6
        text-center
    `;

    return (
        <section
            className="
            py-24
            px-6

            bg-gradient-to-b
            from-pink-50
            via-white
            to-pink-100
            "
        >
            <div className="relative max-w-5xl mx-auto">
                <div className="absolute top-0 left-0 text-6xl opacity-10">
                    🌸
                </div>

                <div className="absolute top-10 right-0 text-7xl opacity-10">
                    🌸
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <p
                        className="
                        uppercase
                        tracking-[5px]
                        text-pink-400
                        text-sm
                        "
                    >
                        Save The Date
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
                        Countdown
                    </h2>

                    <p
                        className="
                        mt-4
                        text-gray-500
                        "
                    >
                        12 Desember 2026
                    </p>
                </motion.div>

                <motion.div
                    animate={{
                        scale: [1, 1.05, 1]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity
                    }}
                    className="
    flex
    justify-center
    mt-10
    "
                >
                    <div
                        className="
        w-20
        h-20

        rounded-full

        bg-white

        shadow-xl

        border-4
        border-pink-100

        flex
        items-center
        justify-center

        text-3xl
        "
                    >
                        💍
                    </div>
                </motion.div>

                <div
                    className="
    mt-10

    grid
    grid-cols-2
    md:grid-cols-4

    gap-5
    "
                >

                    <div className={boxStyle}>
                        <h3 className="text-4xl font-bold text-pink-500">
                            {timeLeft.days}
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Hari
                        </p>
                    </div>

                    <div className={boxStyle}>
                        <h3 className="text-4xl font-bold text-pink-500">
                            {timeLeft.hours}
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Jam
                        </p>
                    </div>

                    <div className={boxStyle}>
                        <h3 className="text-4xl font-bold text-pink-500">
                            {timeLeft.minutes}
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Menit
                        </p>
                    </div>

                    <div className={boxStyle}>
                        <h3 className="text-4xl font-bold text-pink-500">
                            {timeLeft.seconds}
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Detik
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}