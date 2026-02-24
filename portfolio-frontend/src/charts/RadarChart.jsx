import React from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

const RadarAnalytics = ({ data }) => {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      <h3 className="text-center font-semibold text-gray-900 mb-2">Skill Overview</h3>
      <div className="w-full h-64">
        <ResponsiveContainer>
          <RadarChart data={data}>
            <PolarGrid stroke="#E5E7EB" />
            <PolarAngleAxis dataKey="subject" stroke="#111" />
            <Radar
              name="Skills"
              dataKey="A"
              stroke="#111"
              fill="#111"
              fillOpacity={0.2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RadarAnalytics;
