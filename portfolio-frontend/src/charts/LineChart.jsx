import React from "react";
import { LineChart, Line, XAxis, ResponsiveContainer } from "recharts";

const LineAnalytics = ({ data }) => {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      <h3 className="text-center font-semibold text-gray-900 mb-2">Experience Growth</h3>
      <div className="w-full h-56">
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="year" stroke="#444" fontSize={11} />
            <Line type="monotone" dataKey="exp" stroke="#111" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineAnalytics;
