import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles, House, Search, MessageCircle, Bell, Plus, User } from "lucide-react";
import { useNavigate, NavLink } from "react-router-dom";
import { isAction } from "@reduxjs/toolkit";
import { Link } from "react-router-dom";

export default function SideBar(){
    const [show, setShow] = useState(false);

    const navItems = [
        { to: "/", label: "Главная", icon: <House className="w-[20px] h-auto mx-[15px]" /> },
        { to: "/search", label: "Поиск", icon: <Search className="w-[20px] h-auto mx-[15px]" /> },
        { to: "/messages", label: "Сообщения", icon: <MessageCircle className="w-[20px] h-auto mx-[15px]" /> },
        { to: "/notifications", label: "Уведомления", icon: <Bell className="w-[20px] h-auto mx-[15px]" /> },
        { to: "/create", label: "Создать", icon: <Plus className="w-[20px] h-auto mx-[15px]" /> },
        { to: "/profile", label: "Профиль", icon: <User className="w-[20px] h-auto mx-[15px]" /> },
    ];

    useEffect(() => {
        setShow(true);
    }, []);

    return(
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ x: "-100%", opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: "-100%", opacity: 0 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="fixed top-0 left-0 h-full w-[270px] bg-[#f8fbfe] shadow-2xl z-40"
                >
                    <motion.div
                        className="flex items-center justify-center mt-[10px] gap-4"
                        initial={{ opacity: 0, y: -100 }}
                        animate={{ opacity: 1, y: 0 }} // 👈 теперь появится
                        transition={{ duration: 0.4, delay: 0.9 }} // можно добавить задержку
                    >
                        <div 
                            style={{ boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.25)" }}
                            className="w-[40px] h-[40px] gradient-primary  flex items-center justify-center rounded-[15px] 
                                        bg-gradient-to-br from-[hsla(222,91%,62%,1)] to-[hsla(252,89%,67%,1)] z-50">
                            <Sparkles className="w-5 h-5 text-white"></Sparkles>
                        </div>
                        <div className="flex flex-col">
                                <p className="text-[20px] font-bold text-[#7866f6]">
                                    SocialNet
                                </p>
                                <p className="text-[12px] text-[#64748b]">
                                    Cоциальная сеть будущего
                                </p>
                        </div>
                    </motion.div>

                    <div className="w-full h-[0.5px] shadow-2xl bg-[#ecf1f7] my-[30px]"></div>
                    
                    <nav className="flex flex-col justify-center items-center gap-1 z-40">
                        {navItems.map((item, index) => (
                            <motion.div
                                key={item.to}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.15, duration: 0.8 }}
                            >
                                <NavLink
                                    to={item.to}
                                    style={({ isActive }) =>
                                    isActive
                                        ? {
                                            boxShadow:
                                            "inset -26px -20px 61px -37px rgba(229, 246, 246, 1)",
                                        }
                                        : {
                                            boxShadow:
                                            "0px 4px 15px rgba(0, 0, 0, 0.1)",
                                        }
                                    }
                                    className={({ isActive }) =>
                                    `flex items-center w-[240px] h-[40px] rounded-[15px] px-2 transition transform duration-500 hover:scale-110 
                                    ${
                                        isActive
                                        ? "text-white bg-gradient-to-r from-[hsla(220,82%,65%,1)] to-[hsla(254,89%,72%,1)]"
                                        : "text-[#64748b] bg-white"
                                    }`
                                    }
                                >
                                    {item.icon}
                                    <span className="ml-2">{item.label}</span>
                                </NavLink>
                            </motion.div>
                        ))}
                        <Link to={'/profile/me'}>
                            <motion.div
                                className="flex items-center justify-center gap-4 mt-[35px] rounded-[15px] px-5 py-3 bg-white"
                                style={{ boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.1)' }}
                                initial={{ opacity: 0, x: -200 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.5 }}
                                whileHover={{ 
                                    scale: 1.05,
                                    transition: { type: 'tween', duration: 0.5 } // это относится только к hover
                                    }}
                            >
                                <div className="bg-slate-600 rounded-[100%] w-[45px] h-[45px] ">

                                </div>
                                <div>
                                    <p>Имя Фамилия с БД</p>
                                    <p>userName БД</p>
                                </div>
                            </motion.div>
                        </Link>
                    </nav>
                </motion.div>
            )}
        </AnimatePresence>
    )
}