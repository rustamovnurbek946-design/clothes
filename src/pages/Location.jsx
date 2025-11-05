import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const icon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35],
});

export default function Location() {
  const { t } = useTranslation();
  const position = [41.3265, 69.2817]; // NEXT Mall

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6 overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#0f172a] to-[#1e293b] text-white">
      {/* BACKGROUND LIGHT ORBS */}
      <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-indigo-500/20 blur-3xl rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] bg-purple-500/20 blur-3xl rounded-full animate-pulse-slow"></div>
      <div className="absolute top-[40%] right-[40%] w-[250px] h-[250px] bg-blue-400/10 blur-3xl rounded-full animate-pulse-slow"></div>

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center z-10 mb-14"
      >
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-300 drop-shadow-[0_0_15px_rgba(99,102,241,0.6)]">
          🏬 {t("find_us_title")}
        </h1>
        <p className="text-gray-400 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
          {t("find_us_description_1")}{" "}
          <span className="font-semibold text-indigo-400">{t("next_mall")}</span>{" "}
          {t("find_us_description_2")}
        </p>
      </motion.div>

      {/* MAIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="bg-[#111827]/60 backdrop-blur-xl rounded-3xl border border-gray-700 p-10 max-w-6xl w-full shadow-2xl z-10"
      >
        {/* MAP */}
        <div className="w-full h-[450px] rounded-2xl overflow-hidden mb-10 border border-gray-700 shadow-xl">
          <MapContainer
            center={position}
            zoom={15}
            scrollWheelZoom={true}
            className="h-full w-full rounded-xl z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} icon={icon}>
              <Popup>
                <div className="text-center">
                  <h3 className="font-semibold text-indigo-700 mb-1">
                    👕 {t("popup_title")}
                  </h3>
                  <p className="text-sm text-gray-700">{t("popup_address")}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {t("popup_description")}
                  </p>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* INFO GRID */}
        <div className="grid md:grid-cols-3 gap-10 text-center text-gray-200 mb-16">
          {[
            {
              icon: "fa-location-dot",
              title: t("info_address_title"),
              text: t("info_address_text"),
            },
            {
              icon: "fa-phone",
              title: t("info_phone_title"),
              text: t("info_phone_text"),
            },
            {
              icon: "fa-clock",
              title: t("info_time_title"),
              text: t("info_time_text"),
            },
          ].map((item, i) => (
            <div key={i}>
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-600/40 flex items-center justify-center mb-3 shadow-inner shadow-indigo-700/50">
                <i className={`fa-solid ${item.icon} text-indigo-300 text-2xl`}></i>
              </div>
              <h3 className="font-semibold text-lg mb-1 text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ✅ RESPONSIVE CONTACT FORM */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0f172a]/60 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-gray-700 shadow-lg text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-indigo-300">
            ✉️ {t("contact_title")}
          </h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full sm:max-w-3xl mx-auto">
            <input
              type="text"
              placeholder={t("contact_name")}
              className="p-3 rounded-lg bg-[#1e293b] placeholder:text-gray-400 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            />
            <input
              type="email"
              placeholder={t("contact_email")}
              className="p-3 rounded-lg bg-[#1e293b] placeholder:text-gray-400 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            />
            <textarea
              rows="4"
              placeholder={t("contact_message")}
              className="sm:col-span-2 p-3 rounded-lg bg-[#1e293b] placeholder:text-gray-400 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full resize-none"
            ></textarea>
            <button
              type="submit"
              className="sm:col-span-2 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-lg shadow-indigo-700/40 w-full"
            >
              {t("contact_send")}
            </button>
          </form>
        </motion.div>

        {/* BUTTONS */}
        <div className="flex flex-wrap justify-center gap-6 mt-14">
          <a
            rel="noopener noreferrer"
            className="bg-indigo-500 text-white px-8 py-3 rounded-full shadow-lg hover:bg-indigo-400 hover:scale-105 transition-all duration-300"
          >
            {t("show_direction")}
          </a>
          <a
            href="#"
            className="bg-gray-800 border border-gray-600 text-gray-200 px-8 py-3 rounded-full shadow-md hover:bg-gray-700 hover:scale-105 transition-all duration-300"
          >
            {t("make_call")}
          </a>
        </div>
      </motion.div>

      {/* SOCIAL LINKS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-16 text-center z-10"
      >
        <h3 className="text-gray-400 mb-4 text-lg">{t("follow_us")}</h3>
        <div className="flex gap-10 justify-center text-3xl">
          <a href="#" className="hover:text-pink-500 transition-all duration-300">
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a href="#" className="hover:text-blue-400 transition-all duration-300">
            <i className="fa-brands fa-telegram"></i>
          </a>
          <a href="#" className="hover:text-gray-300 transition-all duration-300">
            <i className="fa-brands fa-github"></i>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
