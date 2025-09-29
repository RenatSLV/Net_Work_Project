import React from "react";
import { Input } from "../../components/ui/input.jsx";
import { Label } from "../../components/ui/label.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { verifyCode } from '../../store/slice/ResetPasswordSlice.js';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


import { Binary, Mail, Sparkles} from "lucide-react";

function VerifyCode({ width }) {
    const backgroundImages = [
        "/public/img1.jpeg",
        "/public/img2.jpeg",
        "/public/img3.jpeg",
        "/public/img4.jpeg",
        "/public/img5.jpeg",
        "/public/img6.jpeg",
    ];

    useEffect(() => {
            const interval = setInterval(() => {
              setBgIndex((prev) => (prev + 1) % backgroundImages.length);
            }, 5000);
            return () => clearInterval(interval);
    }, []);

    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [bgIndex, setBgIndex] = useState(0);

    // фронтовые ошибки
    const [errEmail, setErrEmail] = useState('');
    const [errCode, setErrCode] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, verifySuccess } = useSelector((state) => state.resetPassword);

    const handleSubmit = (e) => {
        e.preventDefault();

        let valid = true;

        if (!email.trim()) {
            setErrEmail('Введите Email');
            valid = false;
        } else {
            setErrEmail('');
        }

        if (!code.trim()) {
            setErrCode('Введите Код');
            valid = false;
        } else {
            setErrCode('');
        }

        if (!valid) return;

        dispatch(verifyCode({ email, code }));
    };

    useEffect(() => {
        if (verifySuccess) {
            navigate('/change-password');
        }
    }, [verifySuccess, navigate]);

    return (
        <>
            <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden">
                {/* Лого и Цетата */}
                <motion.div 
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="relative inline-block mb-6 z-40">
                    <motion.div 
                        className="w-20 h-20 mx-auto gradient-primary rounded-3xl flex items-center justify-center shadow-lg bg-[#7866f6] neo-raised relative overflow-hidden"
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        animate={{ 
                        boxShadow: [
                            "0 0 20px rgba(59, 130, 246, 0.3)",
                            "0 0 40px rgba(139, 92, 246, 0.5)",
                            "0 0 20px rgba(59, 130, 246, 0.3)"
                        ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Sparkles className="w-10 h-10 text-white "/>
                        <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                        initial={{ x: '-100%' }}
                        animate={{ x: '200%' }}
                        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                        />
                    </motion.div>
                    </div>
                    <motion.h1 
                    className="text-4xl font-bold text-[#7866f6] mb-2 relative z-40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    >
                    SocialNet
                    </motion.h1>
                    <motion.p 
                    className="text-[#64748b] relative z-40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    >
                    Современная социальная сеть будущего
                    </motion.p>
                </motion.div>
                {/* Смена фона */}
                <div className="absolute inset-0 overflow-hidden">
                    <AnimatePresence mode="wait">
                    <motion.div
                        key={bgIndex}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                        <div 
                        className="w-full h-full bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${backgroundImages[bgIndex]})` }}
                        />
                        {/* Наложение флэш-анимации */}
                        <motion.div
                        className="absolute inset-0 bg-white"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.3, 0] }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        />
                    </motion.div>
                    
                    </AnimatePresence>

                    {/* Градиентное затемнение */}
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,hsla(275,36%,91%,1)_0%,hsla(288,38%,87%,1)_100%)] opacity-60 z-0" />
                    
                    {/* Геометрический фигуры */}
                    <motion.div
                    className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-400/30 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                    className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-purple-400/30 rounded-lg"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    />
                </div>
                    <motion.div
                        className="p-6 rounded-lg border border-white shadow-[15_6px_20px_rgba(255,255,255,0.3)] max-w-sm bg-[linear-gradient(135deg,hsla(275,36%,91%,1)_0%,hsla(288,38%,87%,1)_100%)] z-40"
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-2xl font-bold mb-4 text-center">Подтверждение кода</h2>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <Label htmlFor="email">Email:</Label>
                                <div>

                                </div>
                                <div className="relative">
                                    <Input
                                        id="email"
                                        name="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@mail.ru"
                                        width="325px"
                                    />
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                                </div>
                                {errEmail && <p className="text-red-500 text-sm">{errEmail}</p>}
                                {error?.email && <p className="text-red-500 text-sm">{error.email}</p>}
                            </div>

                            <div>
                                <Label htmlFor="code">Код:</Label>
                                <div className="relative">
                                    <Input
                                        id="code"
                                        name="code"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        placeholder="458759"
                                        width="325px"
                                    />
                                    <Binary className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                                </div>
                                {errCode && <p className="text-red-500 text-sm">{errCode}</p>}
                                {error?.code && <p className="text-red-500 text-sm">{error.code}</p>}
                            </div>

                            {/* Общая ошибка (например, "Неверный код" или "Ошибка сервера") */}
                            {typeof error === "string" && (
                                <p className="text-red-500 text-sm">{error}</p>
                            )}

                            <button
                                className="w-full text-[#ffffff] bg-[#a2a1a1] p-[5px] rounded-[10px]"
                                type="submit"
                            >
                                Проверить
                            </button>

                            {loading && (<p>Загрузка...</p>)}
                        </form>
                    </motion.div>
            </div>
        </>
    );
}

export default VerifyCode;
