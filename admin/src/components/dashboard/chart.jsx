import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Chart({perDaySale}) {

    const data = perDaySale.map(item => ({
      name: item.dayName.trim(),
      value: Number(item.totalSales) - Number(item.tips),
    }));


  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="orange" stopOpacity={0.4} />
            <stop offset="95%" stopColor="orange" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <XAxis dataKey="name" />
        <YAxis/>
        <Tooltip />
        <Area
          type="monotone"
          dataKey="value"
          stroke="orange"
          fillOpacity={1}
          fill="url(#colorValue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
