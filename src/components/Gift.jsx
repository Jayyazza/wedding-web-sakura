import { motion } from "framer-motion";

export default function Gift() {

    const copyText = (text) => {
        navigator.clipboard.writeText(text);
        alert("Nomor berhasil disalin ❤️");
    };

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
                <div className="text-center mb-14">

                    <p
                        className="
                        uppercase
                        tracking-[5px]
                        text-pink-400
                        text-sm
                        "
                    >
                        Wedding Gift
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
                        Amplop Digital
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Doa restu Anda adalah hadiah terindah.
                        Namun jika ingin memberikan tanda kasih,
                        dapat melalui rekening berikut.
                    </p>

                </div>

                <div
                    className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    gap-8
                    "
                >

                    {/* BCA */}
                    <motion.div
                        whileHover={{
                            y: -10
                        }}
                        className="
                        bg-white/80
                        backdrop-blur-md

                        rounded-[30px]

                        p-8

                        shadow-xl
                        "
                    >

                        <div className="text-5xl text-center mb-4">
                            💳
                        </div>

                        <h3
                            className="
                            text-center
                            text-2xl
                            font-bold
                            "
                        >
                            Bank BCA
                        </h3>

                        <p
                            className="
                            text-center
                            text-3xl
                            font-bold
                            text-pink-500
                            mt-4
                            "
                        >
                            1234567890
                        </p>

                        <p
                            className="
                            text-center
                            text-gray-500
                            mt-2
                            "
                        >
                            a.n. Hina
                        </p>

                        <button
                            onClick={() =>
                                copyText("1234567890")
                            }
                            className="
                            mt-6
                            w-full

                            py-3

                            rounded-full

                            bg-pink-400
                            text-white
                            "
                        >
                            Salin Nomor
                        </button>

                    </motion.div>

                    {/* DANA */}
                    <motion.div
                        whileHover={{
                            y: -10
                        }}
                        className="
                        bg-white/80
                        backdrop-blur-md

                        rounded-[30px]

                        p-8

                        shadow-xl
                        "
                    >

                        <div className="text-5xl text-center mb-4">
                            📱
                        </div>

                        <h3
                            className="
                            text-center
                            text-2xl
                            font-bold
                            "
                        >
                            DANA
                        </h3>

                        <p
                            className="
                            text-center
                            text-3xl
                            font-bold
                            text-pink-500
                            mt-4
                            "
                        >
                            081234567890
                        </p>

                        <p
                            className="
                            text-center
                            text-gray-500
                            mt-2
                            "
                        >
                            a.n. Naru
                        </p>

                        <button
                            onClick={() =>
                                copyText("081234567890")
                            }
                            className="
                            mt-6
                            w-full

                            py-3

                            rounded-full

                            bg-pink-400
                            text-white
                            "
                        >
                            Salin Nomor
                        </button>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}