import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { totalIncome } from "../../assets/utils/utils";






export default function DonutChart({response, setTotalIncome}) {

  const mainCourses = response
  ?.filter(item => item.type === "Main Course" ||  item.type === 'Starters' ||  item.type === 'Desserts')
  .map(item => ({
    name: item.name,
    price: item.price,
  }));

  const drinks = response
  ?.filter(item => item.type === "Drinks")
  .map(item => ({
    name: item.name,
    price: item.price,
  }));

  const serviceCharges = [...new Set(response?.map(item=> item.service_charges))];
  
   const data = [
  { name: "Meals", value: totalIncome(mainCourses.map(item=> item.price)) },
  { name: "Drink", value: totalIncome(drinks.map(item=> item.price) )},
  ];

  const total = totalIncome(mainCourses.map(item=> item.price)) + totalIncome(drinks.map(item=> item.price)) + totalIncome(serviceCharges);
  setTotalIncome(total);
  const COLORS = ["orange", "black"];

  return (
    <div style={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>

          {/* Center label */}
          <text
            x="50%"
            y="45%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontSize: "18px", fontWeight: "bold" }}
          >
             {`$${total}`} 
          </text>

          {/* Legend */}
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            formatter={(value) => (
              <span style={{ fontSize: "14px" }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
