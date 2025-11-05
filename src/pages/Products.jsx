import React, { useState } from "react";
import inctance from "../axios";
import { useQuery } from "@tanstack/react-query";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Carousel,
} from "@material-tailwind/react";
import { useTranslation } from "react-i18next";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const { t } = useTranslation();

  // Fetch data
  async function handleGet() {
    const res = await inctance.get("/fruits");
    return res.data;
  }

  const { error, isLoading, data } = useQuery({
    queryKey: ["getProducts"],
    queryFn: handleGet,
  });

  const filteredData = data?.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (itemId, delta) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.id === itemId
            ? { ...i, quantity: Math.max(i.quantity + delta, 0) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const getItemQuantity = (itemId) => {
    const found = cartItems.find((i) => i.id === itemId);
    return found ? found.quantity : 0;
  };
  const getRandomRating = () => (Math.random() * (5 - 4) + 4).toFixed(1);

  // Loading & Error states
  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-400 text-lg">
        Yuklanmoqda...
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500 text-lg">
        Xatolik: {error.message}
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-100">
      {/* === CART ICON === */}
      <div className="flex justify-end px-10 py-5 bg-[#0f172a]/80 backdrop-blur-sm sticky top-0 z-20 shadow-md">
        <button className="relative text-white text-2xl hover:text-indigo-400 transition-all duration-300">
          <i className="fa-solid fa-cart-shopping"></i>
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
              {cartItems.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      {/* === HERO CAROUSEL === */}
      <div className="relative w-full h-[400px] rounded-b-3xl overflow-hidden shadow-2xl">
        <Carousel loop autoplay transition={{ duration: 1.2 }}>
          {[
            "https://www.baks.co.uk/cdn/shop/files/baks-menswear-bournemouth-hps2m.jpg?v=1673345555&width=2130",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
            "https://i.pinimg.com/736x/fe/dd/2d/fedd2de8d3fc70012999f436cd98d57c.jpg",
          ].map((src, index) => (
            <div key={index} className="relative h-[400px] w-full">
              <img
                src={src}
                alt={`fashion-${index}`}
                className="h-full w-full object-cover brightness-[0.8]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-10 text-white">
                <h2 className="text-3xl font-semibold tracking-tight drop-shadow-md">
                  {index === 0
                    ? t("carusel1")
                    : index === 1
                    ? t("carusel2")
                    : t("carusel3")}
                </h2>
                <p className="text-gray-200 mt-2 text-sm font-light">
                  {index === 0
                    ? t("carusel1.1")
                    : index === 1
                    ? t("carusel2.1")
                    : t("carusel3.1")}
                </p>
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      {/* === SEARCH === */}
      <div className="px-10 mt-8 mb-4">
        <input
          type="text"
          placeholder="🔍 Mahsulot nomini kiriting..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-1/2 px-5 py-2.5 rounded-xl bg-[#1e293b] border border-gray-600 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
        />
      </div>

      {/* === PRODUCT GRID === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-10 pb-20">
        {filteredData?.map((item) => {
          const rating = React.useMemo(
            () => item.rating || getRandomRating(),
            [item.id]
          );
          const quantity = getItemQuantity(item.id);

          return (
            <Card
              key={item.id}
              className="bg-[#1e293b] border border-gray-700 shadow-lg rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-indigo-700/20"
            >
              <CardHeader
                shadow={false}
                floated={false}
                className="h-[300px] overflow-hidden relative"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-indigo-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {item.price} so'm
                </span>
              </CardHeader>

              <CardBody className="p-5">
                {/* Nomi + Rating */}
                <div className="flex items-center justify-between mb-2">
                  <Typography
                    color="white"
                    className="font-semibold text-lg tracking-wide"
                  >
                    {item.name}
                  </Typography>
                  <span className="flex items-center gap-1 text-yellow-400 text-sm font-medium">
                    <i className="fa-solid fa-star"></i> {rating}
                  </span>
                </div>

                <Typography
                  variant="small"
                  color="gray"
                  className="opacity-80 leading-relaxed text-sm mb-5"
                >
                  {item.desc ||
                    "Yuqori sifatli, zamonaviy dizayndagi kiyimlar kolleksiyasi."}
                </Typography>

                {quantity === 0 ? (
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-sm hover:shadow-md"
                  >
                    Savatchaga qo'shish
                  </button>
                ) : (
                  <div className="flex items-center justify-between bg-gray-800 rounded-lg py-2 px-4 select-none">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, -1)}
                      className="text-white text-lg px-3 py-1 rounded-md hover:bg-gray-700 transition"
                    >
                      -
                    </button>
                    <span className="text-white text-lg font-medium">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, +1)}
                      className="text-white text-lg px-3 py-1 rounded-md hover:bg-gray-700 transition"
                    >
                      +
                    </button>
                  </div>
                )}
              </CardBody>
            </Card>
          );
        })}
      </div>

      {/* === FOOTER === */}
      <motion.footer
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="bg-[#0f172a] border-t border-gray-700 py-10 px-10 text-gray-300"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Fashion<span className="text-indigo-500">-</span>Store
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Zamonaviy kiyimlar, sifatli matolar va o'ziga xos uslub - bizda
              hammasi bor.
            </p>
            <div className="flex items-center gap-4 mt-4">
              {["facebook-f", "instagram", "telegram", "twitter"].map(
                (icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.2, color: "#818cf8" }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="hover:text-indigo-400 transition-colors text-lg"
                  >
                    <i className={`fab fa-${icon}`}></i>
                  </motion.a>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-3">Bo'limlar</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Bosh sahifa",
                "Mahsulotlar",
                "Biz haqimizda",
                "Bog'lanish",
              ].map((text, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    {text}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-3">Yordam</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Savol-javoblar",
                "Yetkazib berish",
                "Qaytarish shartlari",
                "Maxfiylik siyosati",
              ].map((text, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    {text}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-3">Aloqa</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <i className="fa-solid fa-phone text-indigo-500 mr-2"></i> +998
                90 123 45 67
              </li>
              <li>
                <i className="fa-solid fa-envelope text-indigo-500 mr-2"></i>{" "}
                info@fashionstore.uz
              </li>
              <li>
                <i className="fa-solid fa-location-dot text-indigo-500 mr-2"></i>{" "}
                Toshkent, O'zbekiston
              </li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="border-t border-gray-700 mt-10 pt-5 text-center text-sm text-gray-500"
        >
          © {new Date().getFullYear()}{" "}
          <span className="text-indigo-400 font-semibold">FashionStore</span>.
          Barcha huquqlar himoyalangan.
        </motion.div>
      </motion.footer>
    </div>
  );
};

export default Products;
