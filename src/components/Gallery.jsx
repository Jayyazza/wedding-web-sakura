import { motion } from "framer-motion";

import img1 from "../assets/gallery/naruhina1.jpeg";
import img2 from "../assets/gallery/naruhina2.jpeg";
import img3 from "../assets/gallery/naruhina3.jpeg";
import img4 from "../assets/gallery/naruhina4.jpeg";
import img5 from "../assets/gallery/naruhina5.jpeg";
import img6 from "../assets/gallery/naruhina6.jpeg";

const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
];

export default function Gallery() {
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
            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-16">

                    <p
                        className="
                        uppercase
                        tracking-[5px]
                        text-pink-400
                        text-sm
                        "
                    >
                        Our Moments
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
                        Gallery
                    </h2>

                </div>

                <div
                    className="
                    columns-2
                    md:columns-3
                    gap-4
                    "
                >
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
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
                                delay: index * 0.1
                            }}
                            className="
                            mb-4
                            overflow-hidden
                            rounded-3xl
                            "
                        >
                            <img
                                src={img}
                                alt=""
                                className="
                                w-full

                                hover:scale-110

                                transition-all
                                duration-500

                                cursor-pointer
                                "
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}