import { useEffect, useState } from "react";
import {
    collection,
    getDocs
} from "firebase/firestore";

import { db } from "../firebase";

export default function Wishes() {

    const [messages, setMessages] = useState([]);

    useEffect(() => {

        const fetchData = async () => {

            const querySnapshot =
                await getDocs(
                    collection(db, "rsvp")
                );

            const data = querySnapshot.docs.map(
                (doc) => ({
                    id: doc.id,
                    ...doc.data()
                })
            );

            setMessages(data);
        };

        fetchData();

    }, []);

    return (
        <section className="py-24 px-6">

            <div className="max-w-3xl mx-auto">

                <h2 className="text-center text-5xl mb-10">
                    💌 Ucapan & Doa
                </h2>

                {messages.map((item) => (

                    <div
                        key={item.id}
                        className="
                        bg-white
                        p-5
                        rounded-2xl
                        shadow
                        mb-4
                        "
                    >
                        <h3 className="font-bold">
                            {item.name}
                        </h3>

                        <p className="mt-2">
                            {item.message}
                        </p>

                    </div>

                ))}

            </div>

        </section>
    );
}