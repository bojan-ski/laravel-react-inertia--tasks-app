import React, { useEffect, useState } from "react";

function FlashMessage({ type, message }) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        if (!message) return;
        setShow(true);
        
        const timer = setTimeout(() => setShow(false), 2000);
        return () => clearTimeout(timer);
    }, [message]);

    if (!show || !message) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/25 pt-[150px]">
            <div
                className={`max-w-max mx-auto p-5 md:px-7 rounded-lg ${type === "success" ? "bg-green-500" : "bg-red-500"
                    }`}
            >
                <p className="text-xl text-white font-semibold">
                    {message}
                </p>
            </div>
        </div>
    );
}

export default FlashMessage