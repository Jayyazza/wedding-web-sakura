import { useState } from "react";
import { motion } from "framer-motion";

import { db } from "../firebase";

import {
    collection,
    addDoc
} from "firebase/firestore";

export default function RSVP() {

    const [form, setForm] = useState({
        name: "",
        attendance: "Hadir",
        guest: 1,
        message: ""
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await addDoc(
                collection(db, "rsvp"),
                {
                    ...form,
                    createdAt: new Date()
                }
            );

            alert("Terima kasih atas konfirmasinya ❤️");

            setForm({
                name: "",
                attendance: "Hadir",
                guest: 1,
                message: ""
            });

        } catch (error) {

            console.error(error);

            alert("Gagal mengirim RSVP");

        } finally {

            setLoading(false);

        }
    };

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
            <div className="max-w-2xl mx-auto">

                <div className="text-center mb-12">

                    <p
                        className="
                        uppercase
                        tracking-[5px]
                        text-pink-400
                        text-sm
                        "
                    >
                        RSVP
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
                        Konfirmasi Kehadiran
                    </h2>

                </div>

                <motion.form
                    onSubmit={handleSubmit}
                    className="
                    bg-white/80
                    backdrop-blur-md

                    rounded-[30px]

                    p-8

                    shadow-xl
                    "
                >

                    {/* Nama */}
                    <input
                        type="text"
                        placeholder="Nama Lengkap"
                        required
                        value={form.name}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                name: e.target.value
                            })
                        }
                        className="
                        w-full
                        p-4
                        rounded-xl
                        border
                        mb-4
                        "
                    />

                    {/* Status */}
                    <select
                        value={form.attendance}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                attendance: e.target.value
                            })
                        }
                        className="
                        w-full
                        p-4
                        rounded-xl
                        border
                        mb-4
                        "
                    >
                        <option>Hadir</option>
                        <option>Tidak Hadir</option>
                    </select>

                    {/* Jumlah */}
                    <input
                        type="number"
                        min="1"
                        value={form.guest}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                guest: e.target.value
                            })
                        }
                        className="
                        w-full
                        p-4
                        rounded-xl
                        border
                        mb-4
                        "
                    />

                    {/* Pesan */}
                    <textarea
                        rows="4"
                        placeholder="Ucapan & Doa"
                        value={form.message}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                message: e.target.value
                            })
                        }
                        className="
                        w-full
                        p-4
                        rounded-xl
                        border
                        mb-6
                        "
                    />

                    <button
                        disabled={loading}
                        className="
                        w-full

                        py-4

                        rounded-full

                        bg-pink-400
                        text-white

                        font-semibold

                        hover:scale-[1.02]

                        transition
                        "
                    >
                        {loading
                            ? "Mengirim..."
                            : "Kirim RSVP 💌"}
                    </button>

                </motion.form>

            </div>
        </section>
    );
}