"use client";

import { useState } from "react";
import { financeData } from "@/data/financeData";
import KPI from "@/components/KPI";
import FinanceChart from "@/components/FinanceChart";

export default function Home() {

  const [selectedMonth, setSelectedMonth] = useState("Todos");

  const months = ["Todos", ...financeData.map(item => item.month)];
  const filteredData =
  selectedMonth === "Todos"
    ? financeData
    : financeData.filter(item => item.month === selectedMonth);

  const totalReceita = filteredData.reduce(
    (acc, item) => acc + item.receita,
    0
  );

  const totalDespesa = filteredData.reduce(
    (acc, item) => acc + item.despesa,
    0
  );

  const lucro = totalReceita - totalDespesa;

  return (
    <main className="min-h-screen bg-slate-950 p-10 text-white max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-blue-500">
        Dashboard Analítico Financeiro
      </h1>

      <p className="text-slate-400 mb-6">
        Painel interativo para análise de receitas, despesas e lucro mensal.
      </p>

      <div className="mb-6">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="bg-slate-900 border border-slate-700 p-2 rounded-md"
        >
          {months.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <KPI title="Receita Total" value={totalReceita} />
        <KPI title="Despesa Total" value={totalDespesa} />
        <KPI title="Lucro Líquido" value={lucro} highlight />
      </div>

      <FinanceChart data={filteredData} />
    </main>
  );
}