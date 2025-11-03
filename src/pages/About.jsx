import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
export default function About() {
  const { t } = useTranslation();
  return (
    <section
      className="min-h-screen bg-cover bg-center bg-fixed relative flex flex-col items-center justify-center text-gray-100 px-6 py-16"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=1200&q=80')",
      }}
    >
      {" "}
      {/* Overlay */}{" "}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>{" "}
      {/* Header */}{" "}
      <div className="relative z-10 text-center max-w-3xl">
        {" "}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-white mb-5 tracking-tight"
        >
          {" "}
          {t("about_title")} 🖤{" "}
        </motion.h1>{" "}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-300 text-lg leading-relaxed mb-10"
        >
          {" "}
          <span className="font-semibold text-indigo-400">
            {t("brand_name")}
          </span>{" "}
          — {t("about_intro")}{" "}
        </motion.p>{" "}
      </div>{" "}
      {/* Info Grid */}{" "}
      <div className="relative z-10 mt-10 grid md:grid-cols-2 gap-10 max-w-6xl w-full">
        {" "}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {" "}
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
            alt="Fashion Studio"
            className="rounded-2xl shadow-lg object-cover w-full h-[420px]"
          />{" "}
        </motion.div>{" "}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-[#111827]/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 space-y-5 border border-gray-700"
        >
          {" "}
          <h2 className="text-2xl font-semibold text-white">
            {" "}
            {t("philosophy_title")} ⚡{" "}
          </h2>{" "}
          <p className="text-gray-400 leading-relaxed">
            {t("philosophy_text")}
          </p>{" "}
          <h2 className="text-2xl font-semibold text-white">
            {" "}
            {t("why_choose_us_title")} 🕶️{" "}
          </h2>{" "}
          <ul className="text-gray-400 space-y-2 list-disc pl-5">
            {" "}
            <li>{t("why_1")}</li> <li>{t("why_2")}</li> <li>{t("why_3")}</li>{" "}
            <li>{t("why_4")}</li> <li>{t("why_5")}</li>{" "}
          </ul>{" "}
        </motion.div>{" "}
      </div>{" "}
      {/* Extended section */}{" "}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mt-20 max-w-4xl text-center"
      >
        {" "}
        <h3 className="text-3xl font-semibold text-white mb-4">
          {" "}
          {t("each_outfit_title")} 💫{" "}
        </h3>{" "}
        <p className="text-gray-300 leading-relaxed mb-8">
          {" "}
          {t("each_outfit_text_1")}{" "}
        </p>{" "}
        <p className="text-gray-400 leading-relaxed">
          {" "}
          <span className="text-indigo-400 font-semibold">
            {t("brand_name")}
          </span>{" "}
          {t("each_outfit_text_2")}{" "}
        </p>{" "}
      </motion.div>{" "}
      {/* Footer text */}{" "}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mt-20 text-center text-gray-500"
      >
        {" "}
        <p className="text-sm">
          {" "}
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-indigo-400">
            {t("brand_name")}
          </span>{" "}
          — {t("footer_text")}{" "}
        </p>{" "}
      </motion.div>{" "}
    </section>
  );
}
