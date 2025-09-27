import React from 'react'
import Image from 'next/image';
import proflie from '../app/images/proflie.jpg';
import Link from 'next/link';

export default function ProflieBar() {
    return (
        <div className="min-h-screen bg-black text-white font-inter p-4 sm:p-8 lg:p-12">
            <div className="w-full h-full">

                <div className="bg-gray-800 rounded-2xl shadow-2xl flex flex-col lg:flex-row overflow-hidden relative">

                    <div className="lg:w-1/3 p-8 bg-gray-900 flex flex-col items-center text-center">
                        <h1 className="text-2xl font-extrabold mb-6 self-start text-orange-500 border-orange-500">
                            T<span className='text-white'>eetus Pramotepipop</span>
                        </h1>

                        <div className="w-40 h-40 rounded-xl overflow-hidden mb-4 shadow-xl">
                            <Image src={proflie} alt="Avatar" width={200} height={200} />
                        </div>

                        <h3 className="text-sm font-bold text-gray-400 mb-1">
                            STU ID: 6452410018
                        </h3>

                        <h3 className="text-base text-white-500 font-medium mb-4">
                            Fullstack Web Developer
                        </h3>

                        <div className="flex space-x-3 mb-8">
                            <div>
                                icon
                            </div>
                        </div>

                        <button className="w-full py-3 px-6 bg-orange-600 text-white font-bold text-lg rounded-xl   ">
                            HIRE ME!
                        </button>
                    </div>
                    <div className="lg:w-2/3 p-8 sm:p-12">

                        <h1 className="text-xl font-light mb-4 text-gray-300">
                            Lets Work <span className="font-bold text-orange-500">Together !</span>
                        </h1>

                        <h3 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
                            Hi From <span className="text-orange-500">Yourname</span> , <br />
                            <span className="text-white">Interactive Designer & Fullstack Web Developer</span>
                        </h3>

                        <h3 className="text-gray-400 leading-relaxed mb-10">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Voluptatem eos ratione dicta nihil laborum rerum vel eum iste accusantium aspernatur?
                            Odit iure animi blanditiis veniam voluptatibus quaerat cum, corrupti hic.
                        </h3>
                        <div className="flex space-x-10">

                            <div className="flex flex-col">
                                <span className="text-4xl sm:text-5xl font-extrabold text-orange-500">
                                    3+
                                </span>
                                <span className="text-sm uppercase tracking-wider text-gray-400">
                                    Years of <br /> Experience
                                </span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-4xl sm:text-5xl font-extrabold text-orange-500">
                                    10+
                                </span>
                                <span className="text-sm uppercase tracking-wider text-gray-400">
                                    Projects <br /> Compelete
                                </span>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}
