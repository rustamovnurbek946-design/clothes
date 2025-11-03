import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useTranslation } from "react-i18next";

export default function Buyers() {
  const { t } = useTranslation();

  const data = [
    { month: "Jan", buyers: 2400, returning: 45 },
    { month: "Feb", buyers: 3200, returning: 38 },
    { month: "Mar", buyers: 4100, returning: 52 },
    { month: "Apr", buyers: 3900, returning: 41 },
    { month: "May", buyers: 4500, returning: 48 },
    { month: "Jun", buyers: 4700, returning: 44 },
    { month: "Jul", buyers: 4900, returning: 50 },
    { month: "Aug", buyers: 5300, returning: 47 },
    { month: "Sep", buyers: 5100, returning: 43 },
    { month: "Oct", buyers: 5600, returning: 49 },
    { month: "Nov", buyers: 5800, returning: 46 },
    { month: "Dec", buyers: 6000, returning: 51 },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-200 flex flex-col items-center justify-center px-4 py-10">
      <div className="max-w-5xl w-full bg-[#0f0f0f] p-8 rounded-2xl border border-gray-800 shadow-lg">
        <h1 className="text-3xl font-semibold text-center mb-8 tracking-wide text-[#f97316]">
          {t("buyers_analytics_title")}
        </h1>

        <p className="text-gray-400 text-center mb-10 max-w-2xl mx-auto leading-relaxed">
          {t("buyers_analytics_description")}
        </p>

        <div className="w-full h-[420px] bg-[#0f0f0f] rounded-2xl">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorBuyers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="colorReturning" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#2b2b2b" />
              <XAxis dataKey="month" stroke="#bbb" />
              <YAxis stroke="#bbb" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  borderRadius: "10px",
                  border: "1px solid #333",
                  color: "#fff",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.5)",
                }}
                labelStyle={{ color: "#fff" }}
              />
              <Legend
                verticalAlign="top"
                height={36}
                wrapperStyle={{ color: "#ccc" }}
              />

              <Area
                type="monotone"
                dataKey="buyers"
                name={t("buyers_total")}
                stroke="#f97316"
                fillOpacity={1}
                fill="url(#colorBuyers)"
                strokeWidth={2.5}
              />

              <Area
                type="monotone"
                dataKey="returning"
                name={t("buyers_returning")}
                stroke="#ffffff"
                fillOpacity={1}
                fill="url(#colorReturning)"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2">
          <h2 className="text-lg font-medium text-gray-300">
            {t("buyers_summary_title")}
          </h2>
          <p className="text-sm text-gray-400 text-center max-w-lg">
            {t("buyers_summary_text")}
          </p>
        </div>
      </div>
    </div>
  );
}
