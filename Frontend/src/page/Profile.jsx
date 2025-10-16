import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile, fetchFollowers, fetchFollowing, fetchPosts } from "../store/slice/Profile";
import { logOut, fetchUser } from '../store/auth/authSlice';
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  PenLine,
  MessageCircle,
  MapPin,
  Calendar,
  Check,
  X,
  AtSign,
  Camera,
  Grid3x3,
  Video,
  Bookmark,
  Tag,
  Upload,
  Plus,
  Heart,
} from "lucide-react";
import axiosInstance from "../store/auth/axiosInstance";
import SwitchBtn from '../components/ui/switchBtn.jsx';
import PostCard from "../components/PostCard.jsx";
import getPostWord from '../components/ui/getPostWord.jsx';
import { div } from "framer-motion/client";


export default function Profile() {
  const [avatar, setAvatar] = useState(null);
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [username, setUserName] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [update, setUpdate] = useState(false);

  const [activeBtn, setActiveBtn] = useState('posts');

  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data: profile, followers, following, posts } = useSelector((state) => state.profile || {});
  const { user } = useSelector((state) => state.auth);

  // Проверка мой ли это профиль 
  const isMyProfile = user?.id === profile?.user?.id;


  // Подгрузка с бд
  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchFollowers());
    dispatch(fetchFollowing());
    dispatch(fetchPosts());
    dispatch(fetchUser());
    console.log("auth user", user)
    console.log("profile user", profile?.user)
  }, [dispatch]);

  // Редактировать или нет 
  const handleChange = () => setUpdate(true);
  const handleCancel = () => setUpdate(false);

  const Logout = () => {
        dispatch(logOut());
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem("access");
        const formData = new FormData();

        // Добавляем ТОЛЬКО изменённые поля
        if (bio && bio !== profile.bio) formData.append("bio", bio);
        if (location && location !== profile.location) formData.append("location", location);
        if (avatar) formData.append("avatar", avatar);

        // user.* поля
        if (first_name && first_name !== profile.user.first_name)
        formData.append("user.first_name", first_name);
        if (last_name && last_name !== profile.user.last_name)
        formData.append("user.last_name", last_name);
        if (username && username !== profile.user.username)
        formData.append("user.username", username);

        // Если вообще ничего не изменено
        if ([...formData.keys()].length === 0) {
        console.log("Нет изменений, обновление не требуется");
        setUpdate(false);
        return;
        }

        const response = await axiosInstance.put("/profile/update_profile/", formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
        },
        });

        console.log("Профиль обновлен:", response.data);
        dispatch(fetchProfile());
        setUpdate(false);
    } catch (error) {
        console.error("Ошибка обновления профиля:", error);
        console.log("error.response:", error.response);
        console.log("error.response?.data:", error.response?.data);
    }
    };

  return (
    <div className="flex min-h-screen h-auto overflow-x-hidden flex-col items-center justify-center gap-5 bg-[#f9fbfc]">
      <AnimatePresence>
        <motion.div
          className="fixed top-0 w-full h-[75px] backdrop-blur-xl shadow-md flex justify-between items-center px-[400px]"
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center items-center gap-3">
            <Link
              to={"/"}
              className="flex justify-center items-center w-[35px] h-[35px] shadow-lg rounded-[100%] text-[#000000] bg-white hover:bg-[#3b82f6] hover:text-white duration-700"
            >
              <ArrowLeft className="w-[15px]" />
            </Link>
            <div>
              <p className="font-[600] m-0">{profile?.user?.first_name} {profile?.user?.last_name}</p>
              <p className="text-[#64748b] m-0">
                {posts.length} {getPostWord(posts.length)}
              </p>
            </div>
          </div>
          <div className="flex ">
            <div onClick={Logout} className="cursor-pointer h-auto bg-[#e0e0e0] hover:bg-[#3b82f6] p-[6px] rounded-[15px] duration-500 hover:text-[#ffffff]">
                Выход
            </div>
          </div>
        </motion.div>

        {!profile?.is_filled ? (
            <motion.div
                className="w-[700px] p-[25px] rounded-[20px] flex flex-col justify-center items-center gap-2 bg-[#f9fbfc] shadow-[8px_8px_24px_0px_rgba(211,211,211,1)]"
                initial={{ opacity: 0, y: -200 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <p className="p-0 m-0">В профиле нехватает кое-каких данных </p>
                <div className="flex justify-center items-center w-[200px]  bg-[#e0e0e0] hover:bg-[#3b82f6] p-[8px] rounded-[15px] hover:text-[#ffffff]">
                    <Link>Давай те заполним </Link>
                    <ArrowRight className="w-[16px]" />
                </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              className="flex w-[750px] min-h-[300px] bg-[#f9fbfc] rounded-[15px] p-[25px] shadow-[8px_8px_24px_0px_rgba(209,216,227,1)] mt-[95px] justify-center items-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              {!update ? (
                <>
                  <div className="flex flex-col items-center gap-5 w-full">
                    {profile?.avatar ? (
                      <img
                        src={profile.avatar}
                        className="w-[125px] h-[125px] rounded-[100%] border-[#C0C0C0] border-[3px] object-cover shadow-lg"
                        alt=""
                      />
                    ) : (
                      <img
                        src={"/public/defaultAvatarNET.png"}
                        className="w-[125px] h-[125px] rounded-[100%] border-[#C0C0C0] border-[3px] object-cover shadow-lg"
                        alt=""
                      />
                    )}
                    {isMyProfile && (
                      <div className="flex flex-col w-[200px] gap-2">
                      <button
                        onClick={handleChange}
                        className="flex text-white bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] py-[4px] px-[10px] font-[600] text-[14px] justify-center items-center gap-2 rounded-[10px] shadow-2xl transform transition duration-500 hover:scale-105"
                      >
                        <PenLine className="w-[14px] h-[14px]" /> Редактировать
                      </button>
                      <Link className="flex text-white bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] py-[4px] px-[10px] font-[600] text-[14px] justify-center items-center gap-2 rounded-[10px] shadow-2xl transform transition duration-500 hover:scale-105">
                        <MessageCircle className="w-[14px] h-[14px]" /> Сообщение
                      </Link>
                    </div>
                    )}
                  </div>
                  <div className="w-[1000px] flex flex-col gap-[7px]">
                    <p className="text-[34px] font-[700] text-[#6070f6] m-0">
                      {profile.user.first_name} {profile.user.last_name}
                    </p>
                    <p className="text-[#64748b] m-0">@{profile.user.username}</p>
                    <p className="m-0 max-w-[380px] break-words">{profile.bio}</p>
                    <div className="flex gap-2">
                      <p className="text-[#64748b] m-0 flex items-center justify-center gap-[5px]">
                        <MapPin className="w-[14px] h-[14px]" /> {profile.location}
                      </p>
                      <p className="text-[#64748b] m-0 flex items-center justify-center gap-[5px]">
                        <Calendar className="w-[14px] h-[14px]" /> День рождение: {profile.birthday}
                      </p>
                    </div>
                    <div className="flex items-center gap-6 text-center">
                      <motion.div
                        className="p-2 rounded-[15px] shadow-[8px_8px_24px_-5px_rgb(205,207,229)]"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                      >
                        <p className="text-[#7368f6] font-[700] text-[20px] duration-500 hover:scale-110">{posts.length}</p>
                        <p className="text-[#64748b] text-[14px]">Постов</p>
                      </motion.div>
                      <motion.div
                        className="p-2 rounded-[15px] shadow-[8px_8px_24px_-5px_rgb(205,207,229)]"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                      >
                        <p className="text-[#7368f6] font-[700] text-[20px] duration-500 hover:scale-110">{followers.length}</p>
                        <p className="text-[#64748b] text-[14px]">Подписчиков</p>
                      </motion.div>
                      <motion.div
                        className="p-2 rounded-[15px] shadow-[8px_8px_24px_-5px_rgb(205,207,229)]"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                      >
                        <p className="text-[#7368f6] font-[700] text-[20px] duration-500 hover:scale-110">{following.length}</p>
                        <p className="text-[#64748b] text-[14px]">Подписок</p>
                      </motion.div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <form method="" className="flex gap-5 w-full">
                    <div className="flex flex-col gap-5 w-full items-center justify-center relative">
                      {/* АВАТАР С КАМЕРОЙ */}
                      <div className="relative w-[130px] h-[130px]">
                        <input
                          id="avatar-upload"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setAvatar(e.target.files[0])}
                          className="hidden"
                        />
                        <label htmlFor="avatar-upload" className="cursor-pointer relative">
                          <div className="w-[120px] h-[120px] rounded-full border-[4px] border-white shadow-[0_4px_10px_rgba(0,0,0,0.1)] overflow-hidden">
                            <img
                              src={
                                avatar
                                  ? URL.createObjectURL(avatar)
                                  : profile?.avatar || "/public/defaultAvatarNET.png"
                              }
                              alt="avatar"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="absolute bottom-0 right-0 bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] w-[36px] h-[36px] rounded-full flex items-center justify-center shadow-lg duration-500 hover:scale-110 transition-transform">
                            <Camera className="w-[18px] h-[18px] text-white" />
                          </div>
                        </label>
                      </div>

                      <div className="flex gap-5 mt-2">
                        <button
                          type="submit"
                          onClick={handleSave}
                          className="flex text-white bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] py-[4px] px-[10px] font-[600] text-[14px] justify-center items-center gap-2 rounded-[10px] shadow-2xl transform transition duration-500 hover:scale-105"
                        >
                          <Check className="w-[14px] h-[14px]" /> Сохранить
                        </button>
                        <button
                          onClick={handleCancel}
                          className="flex text-black bg-white py-[4px] px-[10px] font-[600] text-[14px] justify-center items-center gap-2 rounded-[10px] shadow-2xl transform transition duration-500 hover:scale-105 hover:bg-[#3b82f6] hover:text-white"
                        >
                          <X className="w-[14px] h-[14px]" /> Отмена
                        </button>
                      </div>
                    </div>

                    {/* ПОЛЯ ФОРМЫ */}
                    <div className="w-[1000px] flex flex-col gap-[7px]">
                      <div className="flex gap-4">
                        <div className="flex flex-col gap-2">
                          <label className="text-[#64748b] text-[14px]">Имя</label>
                          <input
                            className="w-[200px] h-[40px] rounded-[20px] shadow-inner focus:outline-none pl-[15px] text-[14px]"
                            type="text"
                            placeholder={profile.user.first_name}
                            value={first_name}
                            onChange={(e) => setFirstName(e.target.value)}
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-[#64748b] text-[14px]">Фамилия</label>
                          <input
                            className="w-[200px] h-[40px] rounded-[20px] shadow-inner focus:outline-none pl-[15px] text-[14px]"
                            type="text"
                            placeholder={profile.user.last_name}
                            value={last_name}
                            onChange={(e) => setLastName(e.target.value)}
                          />
                        </div>
                      </div>
                      <label className="text-[#64748b] text-[14px]">Никнейм</label>
                      <div className="relative w-full flex flex-col items-center">
                        <AtSign className="absolute left-3 w-[14px] h-[14px] text-[#64748b] mt-[15px]" />
                        <input
                          type="text"
                          placeholder={profile.user.username}
                          value={username}
                          onChange={(e) => setUserName(e.target.value)}
                          className="w-full h-[40px] rounded-[20px] shadow-inner focus:outline-none pl-[35px] text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="text-[#64748b] text-[14px]">О себе</label>
                        <textarea
                          value={bio}
                          placeholder={profile.bio}
                          className="w-full min-h-[70px] max-h-[100px] rounded-[20px] shadow-inner focus:outline-none pl-[10px] text-[14px]"
                          maxLength={170}
                          onChange={(e) => setBio(e.target.value)}
                        />
                        <span className="text-[#64748b] text-[12px]">{bio.length}/170</span>
                      </div>
                      <div>
                        <label className="text-[#64748b] text-[14px]">Местоположение</label>
                        <input
                          type="text"
                          placeholder={profile.location}
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full h-[40px] rounded-[20px] shadow-inner focus:outline-none pl-[15px] text-[14px]"
                        />
                      </div>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        )}
        
        { isMyProfile && profile?.is_filled && (
          <>
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 2 }}
                className="w-[750px] py-2 flex items-center justify-around px-1 bg-[#ffffff] rounded-[20px] shadow-[inset_8px_8px_24px_0px_rgba(209,216,227,1)] ">
                    <SwitchBtn
                      content={<Grid3x3 />}
                      text="Посты"
                      isActive={activeBtn === "posts"}
                      onClick={() => setActiveBtn("posts")}
                    />
                    <SwitchBtn
                      content={<Video />}
                      text="Видео"
                      isActive={activeBtn === "videos"}
                      onClick={() => setActiveBtn("videos")}
                    />
                    <SwitchBtn
                      content={<Bookmark />}
                      text="Сохранённые"
                      isActive={activeBtn === "saved"}
                      onClick={() => setActiveBtn("saved")}
                    />
                    <SwitchBtn
                      content={<Tag />}
                      text="Отмеченные"
                      isActive={activeBtn === "tags"}
                      onClick={() => setActiveBtn("tags")}
                    />
            </motion.div>

            {/* Отображение */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="w-[750px] h-auto mt-6 flex justify-center items-center gap-3"
            >
              {activeBtn === "posts" && (
                posts && posts.length > 0 ? (
                  <div className="flex flex-col gap-8 mb-[20px]">
                    {posts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col justify-center items-center gap-2 mt-10">
                    <div className="p-[15px] bg-[linear-gradient(135deg,hsla(152,100%,50%,1)_0%,hsla(186,100%,69%,1)_100%)] rounded-[15px] shadow-[8px_8px_24px_8px_rgba(215,222,231,1)]">
                      <Grid3x3 className="text-white"></Grid3x3>
                    </div>
                    <p className="font-semibold">Пока нет постов</p>
                    <p className="text-[#69788f]">Создайте свой первый пост</p>
                    <Link
                      to="/create-post"
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] text-white rounded-[10px] text-[14px] font-[500] hover:scale-105 duration-300"
                    >
                      <Plus className="w-[14px]" />
                      Создать пост
                    </Link>
                  </div>
                )
              )}

              {activeBtn === "videos" && (
                profile?.videos && profile.videos.length > 0 ? (
                  <div className="w-full grid grid-cols-3 gap-3">
                    {profile.videos.map((video) => (
                      <motion.video
                        key={video.id}
                        src={video.file}
                        controls
                        whileHover={{ scale: 1.03 }}
                        className="w-full h-[180px] rounded-[15px] shadow-md object-cover"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col justify-center items-center gap-2 mt-10">
                    <div className="p-[15px] bg-[linear-gradient(135deg,hsla(191,90%,44%,1)_0%,hsla(215,89%,58%,1)_100%)] rounded-[15px] shadow-[8px_8px_24px_8px_rgba(215,222,231,1)]">
                      <Video className="text-white"></Video>
                    </div>
                    <p className="font-semibold">Пока нет видео</p>
                    <p className="text-[#69788f]">Загрузите первое видео</p>
                    <Link
                      to="/upload-video"
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-[#3b82f6] to-[#7c3aed] text-white rounded-[10px] text-[14px] font-[500] hover:scale-105 duration-300"
                    >
                      <Upload className="w-[14px]" />
                      Загрузить видео
                    </Link>
                  </div>
                )
              )}

              {activeBtn === "saved" && (
                <div className="flex flex-col justify-center items-center gap-2 mt-10">
                  <div className="p-[15px] bg-[linear-gradient(135deg,hsla(264,80%,64%,1)_0%,hsla(326,74%,59%,1)_100%)] rounded-[15px] shadow-[8px_8px_24px_8px_rgba(215,222,231,1)]">
                      <Bookmark className="text-white"></Bookmark>
                    </div>
                    <p className="font-semibold">Нет сохранённых постов, видео</p>
                    <p className="text-[#69788f]">Сохраняйте понравившиеся посты или видео здесь</p>
                </div>
              )}

              {activeBtn === "tags" && (
                <div className="flex flex-col justify-center items-center gap-2 mt-10">
                  <div className="p-[15px] bg-[linear-gradient(135deg,hsla(25,100%,58%,1)_0%,hsla(333,85%,49%,1)_100%)] rounded-[15px] shadow-[8px_8px_24px_8px_rgba(215,222,231,1)]">
                      <Tag className="text-white"></Tag>
                    </div>
                    <p className="font-semibold">Вас пока не отмечали</p>
                    <p className="text-[#69788f]">Когда вас отметят в постах, они появятся здесь</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
