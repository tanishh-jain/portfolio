import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const colors = ["#111", "#333", "#555", "#777"];

const DonutAnalytics = ({ data }) => {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-4">
      <h3 className="text-center font-semibold text-gray-900 mb-2">Skill Categories</h3>

      <div className="w-full h-56">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DonutAnalytics;
