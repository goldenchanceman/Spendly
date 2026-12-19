"use client";

import { Menu, Moon, Plus, Sun } from "lucide-react";
import { useState } from "react";

export function Header({ title, onAdd }: { title: string; onAdd: () => void }) {
  const [dark, setDark] = useState(false);
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-7">
      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 text-slate-500 md:hidden" aria-label="Open navigation"><Menu size={20}/></button>
        <h1 className="text-xl font-bold tracking-tight text-slate-800">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onAdd} className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"><Plus size={17}/><span className="hidden sm:inline">Add Transaction</span><span className="sm:hidden">Add</span></button>
        <button onClick={() => setDark(!dark)} aria-label="Toggle theme (visual placeholder)" className="rounded-lg p-2.5 text-slate-500 hover:bg-slate-100">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
      </div>
    </header>
  );
}
