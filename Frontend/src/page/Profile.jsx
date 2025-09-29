import React, {useState, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "../store/slice/Profile";

import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import { ArrowLeft } from 'lucide-react';
import { p } from "framer-motion/client";


export default function Profile() {
    
    const dispatch = useDispatch();
    const { data: profile, loading, error } = useSelector((state) => state.profile || {});

    useEffect(() => {
        dispatch(fetchProfile());
    }, [dispatch]);

    

    return(
        <div className="flex flex-col items-center justify-center gap-5 bg-[#f9fbfc]">
            <AnimatePresence>
                <motion.div
                    className="fixed top-0 w-full h-[75px] backdrop-blur-xl shadow-md flex justify-center items-center pr-[575px]"
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6}}
                >
                    <div className="flex justify-center items-center gap-3">
                        <Link to={'/'} className="flex justify-center items-center w-[35px] h-[35px] shadow-lg rounded-[100%] text-[#000000] bg-white hover:bg-[#3b82f6] hover:text-white duration-700">
                            <ArrowLeft className="w-[15px]"></ArrowLeft>
                        </Link>
                        <div>
                            <p className="font-[600] m-0">Имя пользователя</p>
                            <p className="text-[#64748b] m-0">кол посты</p>
                        </div>
                    </div>
                </motion.div>

                { !profile?.is_filled ? (
                    <p className="mt-[100px]">Заполни данные!!!</p>
                ) : (
                    <AnimatePresence>
                        <motion.div
                            className="w-[750px] h-[300px] bg-[#f9fbfc] rounded-[15px] shadow-[8px_8px_24px_0px_rgba(209,216,227,1)] mt-[95px]"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            
                        </motion.div>
                        
                        <motion.div
                            className="w-[750px] h-[300px] bg-slate-500"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            
                        </motion.div>
                        <motion.div
                            className="w-[750px] h-[300px] bg-slate-500"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            
                        </motion.div>
                        <motion.div
                            className="w-[750px] h-[300px] bg-slate-500"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            
                        </motion.div>
                    </AnimatePresence>
                )}

            </AnimatePresence>
        </ div>
    );
}