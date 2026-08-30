import morning from './assets/images/morning.jfif'
import afternoon from './assets/images/afternoon.jpg'
import night from './assets/images/night.jpg'
import { useState, useEffect, useRef } from 'react'
import Chatbot from './chatbot';

function HomePage() {
    function getBackground() {
        const hour = new Date().getHours();

            if (hour >= 4 && hour < 12) {
                return morning;
            }

            if (hour >=12 && +hour < 19) {
                return afternoon;
            }

            return night;
        }

    const [msgs, setmsgs] = useState([])
    const [input, setInput] = useState("");

    // Reference to the bottom of the messages
    const messagesEndRef = useRef(null);


    // Automatically scroll to the newest message
    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [msgs]);


    const SendMessage = async () => {

        if (input.trim() === "") return;


        // USER MESSAGE

        const newMsg = {
            id: Date.now(),
            sender: "user",
            txt: input
        }

        setmsgs((prevmsgs) => [...prevmsgs, newMsg]);


        // ASK CHATBOT FOR RESPONSE

        const reply = await Chatbot.getResponse(input);


        // CLEAR INPUT

        setInput("");


        // BOT MESSAGE

        setTimeout(() => {

            const botMsg = {
                id: Date.now() + 1,
                sender: "bot",
                txt: reply
            }

            setmsgs((prevmsgs) => [...prevmsgs, botMsg]);

        }, 700);

    }


    return (

        <div className='container w-100% h-min flex items-center justify-center overflow-x-auto'>

            <div className="mainbody m-0 w-100 bg-cover bg-center bg-amber-400 h-screen relative overflow-hidden overflow-x-auto">


                {/* BACKGROUND IMAGE */}

                <img
                    src={getBackground()}
                    className='w-full h-full object-cover blur-[3px] inset-0 absolute'
                />


                <section className='content relative h-full flex flex-col w-full'>


                    {/* MESSAGES */}

                    <div className='flex-1 overflow-y-auto p-5 pb-24'>

                        <div className="mx-auto flex max-w-2xl flex-col gap-3">

                            {msgs.map((msg) => {

                                return (

                                    <div
                                        key={msg.id}
                                        className={`flex ${
                                            msg.sender === "user"
                                                ? "justify-end"
                                                : "justify-start"
                                        }`}
                                    >

                                        <div
                                            className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                                                msg.sender === "user"
                                                    ? "bg-blue-500 text-white"
                                                    : "bg-black/50   text-white backdrop-blur-md"
                                            }`}
                                        >

                                            {msg.txt}

                                        </div>

                                    </div>

                                )

                            })}


                            {/* 
                                Invisible element at the bottom.
                                React will scroll to this whenever
                                a new message is added.
                            */}

                            <div ref={messagesEndRef}></div>


                        </div>

                    </div>


                    {/* INPUT BAR */}

                    <section className="inputs absolute bottom-0 type bar z-10 w-full">


                        {/* INPUT */}

                        <input
                            type="text"
                            placeholder="Enter Your Message !"

                            className='w-[70%] h-10 border-2 border-solid border-black placeholder-white transition focus:border-white/60 focus:bg-white/25 backdrop-blur-md'

                            onChange={(e) => setInput(e.target.value)}

                            value={input}

                            onKeyDown={(e) => {

                                if (e.key === "Enter") {
                                    SendMessage();
                                }

                            }}
                        />


                        {/* SEND BUTTON */}

                        <button
                            className='sendbtn w-[30%] border-3 border-solid border-black h-10 text-white focus:border-white/60 focus:bg-white/25 backdrop-blur-md'

                            onClick={SendMessage}
                        >
                            Send
                        </button>


                    </section>


                </section>


            </div>

        </div>

    )

}

export default HomePage