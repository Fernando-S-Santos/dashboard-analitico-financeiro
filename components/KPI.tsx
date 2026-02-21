import CountUp from "react-countup";

interface KPIProps {
  title: string;
  value: number;
  highlight?: boolean;
}

export default function KPI({ title, value, highlight }: KPIProps) {
  const isNegative = value < 0;

  return (
    <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-800">
      <h3 className="text-slate-400 text-sm">{title}</h3>
      <p
        className={`text-2xl font-bold mt-2 ${
          highlight
            ? isNegative
              ? "text-red-500"
              : "text-green-500"
            : "text-blue-500"
        }`}
      >
        R${" "}
        <CountUp
          end={value}
          duration={0.8}
          separator="."
        />
      </p>
    </div>
  );
}