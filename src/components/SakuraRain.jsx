import { motion } from "framer-motion";

export default function SakuraRain() {

    const petals = Array.from({ length: 25 });

    return (
        <>
            {petals.map((_, index) => {

                const left = Math.random() * 100;
                const duration = 8 + Math.random() * 10;
                const delay = Math.random() * 5;
                const size = 12 + Math.random() * 16;

                return (
                    <motion.div
                        key={index}
                        initial={{
                            y: -100,
                            x: 0,
                            rotate: 0,
                            opacity: 0.8
                        }}
                        animate={{
                            y: "110vh",
                            x: [-20, 20, -10, 10],
                            rotate: 360
                        }}
                        transition={{
                            duration,
                            repeat: Infinity,
                            delay,
                            ease: "linear"
                        }}
                        style={{
                            left: `${left}%`,
                            width: size,
                            height: size,
                        }}
                        className="
                            absolute
                            top-0
                            z-10
                            bg-pink-200
                            rounded-[50%_0_50%_50%]
                            opacity-70
                            "
                    />
                );
            })}
        </>
    );
}