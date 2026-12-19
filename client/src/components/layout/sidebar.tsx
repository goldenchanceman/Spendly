"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ArrowLeftRight, Wallet, ChartNoAxesColumn, Settings, WalletCards } from "lucide-react";

const items = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { label: "Budgets", href: "#", icon: Wallet, disabled: true },
  { label: "Reports", href: "#", icon: ChartNoAxesColumn, disabled: true },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden min-h-screen w-[238px] shrink-0 border-r border-slate-200 bg-[#f1f4f8] md:flex md:flex-col">
      <Link href="/" className="flex h-[72px] items-center gap-3 border-b border-slate-200 px-6">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-500 text-white"><WalletCards size={21}/></span>
        <span className="text-[19px] font-bold tracking-tight">Spendly</span>
      </Link>
      <nav aria-label="Main navigation" className="flex-1 space-y-1 px-3 py-6">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">Workspace</p>
        {items.map(({label,href,icon:Icon,disabled}) => {
          const active = pathname === href;
          const content = <><Icon size={18}/><span>{label}</span></>;
          const cls = `flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${active ? "bg-[#d9efeb] text-[#167b68]" : disabled ? "cursor-not-allowed text-slate-400" : "text-slate-600 hover:bg-white hover:text-slate-900"}`;
          return disabled ? <div key={label} aria-disabled="true" className={cls}>{content}</div> : <Link key={label} href={href} aria-current={active ? "page" : undefined} className={cls}>{content}</Link>;
        })}
      </nav>
      <div className="border-t border-slate-200 p-3"><div className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-500"><Settings size={18}/>Settings</div></div>
    </aside>
  );
}
