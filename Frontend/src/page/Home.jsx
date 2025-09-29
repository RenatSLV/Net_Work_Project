import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import SideBar from "../components/SideBar";
import Posts from "../components/Posts";

const Home = () => {
  return (
    <>
      <div>
        <SideBar></SideBar>
        <Posts></Posts>
      </div>

    </>
  );
};

export default Home;
