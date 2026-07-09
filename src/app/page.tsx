"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useNavigation } from "@/store/navigation";
import HomeView from "@/views/HomeView";
import DrupathiVastraView from "@/views/DrupathiVastraView";
import CrochetView from "@/views/CrochetView";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import CustomCursor from "@/components/luxury/CustomCursor";
import LoadingScreen from "@/components/luxury/LoadingScreen";

export default function Home() {
  const { view, hasLoaded } = useNavigation();

  return (
    <>
      <CustomCursor />
      <LoadingScreen />

      {/* The main shell — always present, with smooth transitions between views */}
      <div
        className={`relative min-h-screen flex flex-col transition-opacity duration-1000 ${
          hasLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Header />

        <main className="flex-1 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {view === "home" && <HomeView />}
              {view === "drupathi-vastra" && <DrupathiVastraView />}
              {view === "crochet" && <CrochetView />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </>
  );
}
