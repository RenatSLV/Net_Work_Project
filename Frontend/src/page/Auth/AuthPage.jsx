import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, loginUser } from "../../store/auth/authSlice.js";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import { Label } from "../../components/ui/label.jsx";

// lucide
import { Eye, EyeOff, User, Mail, Lock, Sparkles, ArrowRight, UserPlus, LogIn } from "lucide-react";

const backgroundImages = [
  "/public/img1.jpeg",
  "/public/img2.jpeg",
  "/public/img3.jpeg",
  "/public/img4.jpeg",
  "/public/img5.jpeg",
  "/public/img6.jpeg",
];

const AuthPage = ( {width} ) => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [localError, setLocalError] = useState("");
  const [bgIndex, setBgIndex] = useState(0);

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  // меняем фон каждые 5 секунд
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
    setLocalError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isRegister) {
      if (formData.password.length < 6) {
        setLocalError("Пароль должен содержать минимум 6 символов");
        return;
      }
      if (formData.password !== formData.confirm_password) {
        setLocalError("Пароли не совпадают");
        return;
      }

      const result = await dispatch(registerUser(formData));
      if (result.error && result.payload) {
        setFieldErrors(result.payload);
      } else if (!result.error) {
        navigate("/");
      }
    } else {
      const result = await dispatch(
        loginUser({ email: formData.email, password: formData.password })
      );
      if (!result.error) navigate("/");
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setFieldErrors({});
    // setTouchedFields(new Set());
    setFormData({
      first_name: "",
      last_name: "",
      username: "",
      email: "",
      password: "",
      confirm_password: ""
    });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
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
        <div className="absolute inset-0 bg-[linear-gradient(135deg,hsla(275,36%,91%,1)_0%,hsla(288,38%,87%,1)_100%)] opacity-60" />
        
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

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* Лого и Цетата */}
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative inline-block mb-6">
              <motion.div 
                className="w-20 h-20 mx-auto gradient-primary rounded-3xl flex items-center justify-center shadow-lg bg-gradient-to-br from-[hsla(222,91%,62%,1)] to-[hsla(252,89%,67%,1)] neo-raised relative overflow-hidden"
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
                <Sparkles className="w-10 h-10 text-white" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
              </motion.div>
            </div>
            <motion.h1 
              className="text-4xl font-bold text-[#7866f6] mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              SocialNet
            </motion.h1>
            <motion.p 
              className="text-[#64748b]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Современная социальная сеть будущего
            </motion.p>
          </motion.div>

          {/* Форма авторизации */}
          <motion.div
            id="auth-form"
            className="rounded-2xl p-8 border border-white shadow-[15_6px_20px_rgba(255,255,255,0.3)] backdrop-blur-xl bg-[linear-gradient(135deg,hsla(275,36%,91%,1)_0%,hsla(288,38%,87%,1)_100%)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Моде смены */}
            <div className="flex mb-6 p-1 rounded-xl">
              <button
                onClick={switchMode}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  !isRegister 
                    ? 'bg-white  text-foreground shadow-md neo-raised' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                disabled={loading}
              >
                <LogIn className="w-4 h-4 inline mr-2" />
                Вход
              </button>
              <button
                onClick={switchMode}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isRegister 
                    ? 'bg-white  text-foreground shadow-md neo-raised' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                disabled={loading}
              >
                <UserPlus className="w-4 h-4 inline mr-2" />
                Регистрация
              </button>
            </div>
          

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                  {isRegister && (
                    <motion.div
                      key="signup-fields"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      {/* Name Fields */}
                      <div className="flex  gap-3">
                        <div>
                          <Label htmlFor="first_name">
                            Имя
                          </Label>
                          <div className="relative">
                            <Input
                              name="first_name"
                              type="text"
                              placeholder="Анна"
                              value={formData.first_name}
                              onChange={handleChange}
                              // onBlur={() => handleBlur('firstName')}
                              className={"h-[42px] rounded-[15px] pl-[35px] focus:outline-none"}
                              width={'180px'}
                              disabled={loading}
                            />
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                          </div>
                          {fieldErrors.first_name && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-xs text-destructive mt-1"
                            >
                              {fieldErrors.first_name}
                            </motion.p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="last_name">
                            Фамилия
                          </Label>
                          <Input
                            name="last_name"
                            type="text"
                            placeholder="Петрова"
                            value={formData.last_name}
                            onChange={handleChange}
                            // onBlur={() => handleBlur('lastName')}
                            disabled={loading}
                            className={"h-[42px] rounded-[15px] pl-[10px] focus:outline-none"}
                            width={'180px'}
                          />
                          {fieldErrors.last_name && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-xs text-destructive mt-1"
                            >
                              {fieldErrors.last_name}
                            </motion.p>
                          )}
                        </div>
                      </div>

                      {/* Username */}
                      <div>
                        <Label htmlFor="username">
                          Никнейм
                        </Label>
                        <div className="relative">
                          <Input
                            name="username"
                            type="text"
                            placeholder="anna_petrova"
                            value={formData.username}
                            onChange={handleChange}
                            // onBlur={() => handleBlur('username')}
                            disabled={loading}
                          />
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b] text-sm">@</span>
                        </div>
                        {fieldErrors.username && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-destructive mt-1"
                          >
                            {fieldErrors.username}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* Email */}
                <div>
                  <Label htmlFor="email">
                    Email
                  </Label>
                  <div className="relative">
                    <Input
                      name="email"
                      type="email"
                      placeholder="anna@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      // onBlur={() => handleBlur('email')}
                      disabled={loading}
                    />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                  </div>
                  {fieldErrors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-destructive mt-1"
                    >
                      {fieldErrors.email}
                    </motion.p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <Label htmlFor="password">
                    Пароль
                  </Label>
                  <div className="relative">
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      // onBlur={() => handleBlur('password')}
                      disabled={loading}
                    />
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md hover:bg-background/50"
                      disabled={loading}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4 text-[#64748b]" /> : <Eye className="w-4 h-4 text-[#64748b]" />}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-destructive mt-1"
                    >
                      {fieldErrors.password}
                    </motion.p>
                  )}
                </div>

                {/* Confirm Password */}
                <AnimatePresence>
                  {isRegister && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Label htmlFor="confirm_password">
                        Подтвердите пароль
                      </Label>
                      <div className="relative">
                        <Input
                          name="confirm_password"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={formData.confirm_password}
                          onChange={handleChange}
                          // onBlur={() => handleBlur('confirmPassword')}
                          disabled={loading}
                        />
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md hover:bg-background/50"
                          disabled={loading}
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4 text-[#64748b]" /> : <Eye className="w-4 h-4 text-[#64748b]" />}
                        </button>
                      </div>
                      {fieldErrors.confirm_password && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-destructive mt-1"
                        >
                          {fieldErrors.confirm_password}
                        </motion.p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <motion.div 
                  className="pt-4"
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    disabled={loading}
                    className={"w-full text-[#ffffff] bg-[#a2a1a1]"}
                  >
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0, rotate: 0 }}
                          animate={{ opacity: 1, rotate: 360 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-[200px] h-5 border-2 border-white border-t-white rounded-full"
                        />
                      ) : (
                        <motion.span
                          key="text"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className="flex items-center justify-center"
                        >
                          {isRegister ? 'Создать аккаунт' : 'Войти'}
                          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* Ripple effect */}
                    <motion.div
                      className="absolute inset-0 bg-white/20 rounded-xl"
                      initial={{ scale: 0, opacity: 0 }}
                      whileTap={{ scale: 2, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Button>
                </motion.div>
            </form>
              {!isRegister && 
                <motion.div 
                  className="text-center mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <Link to={"/reset-password"} className="text-[#6095f6]">Забыли пароль?</Link>
                </motion.div>
              }
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;
