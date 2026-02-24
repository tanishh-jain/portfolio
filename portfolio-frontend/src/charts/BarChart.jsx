import React from "react";
import { BarChart, Bar, XAxis, ResponsiveContainer } from "recharts";

const BarAnalytics = ({ data }) => {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      <h3 className="text-center font-semibold text-gray-900 mb-2">Tech Expertise</h3>
      <div className="w-full h-56">
        <ResponsiveContainer>
          <BarChart data={data}>
            <Bar dataKey="value" fill="#111" radius={[6, 6, 0, 0]} />
            <XAxis dataKey="name" stroke="#444" fontSize={11} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarAnalytics;
