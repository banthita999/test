"use client";

import React from "react";
import { Minus, Plus, AlertCircle } from "lucide-react";

function BakeryIllustration({ type }) {
  if (type === "cake") {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 rounded-xl bg-gradient-to-br from-indigo-900 to-sky-900 p-1.5 shadow-inner">
        <ellipse cx="40" cy="60" rx="28" ry="8" fill="#cbd5e1" opacity="0.9" />
        <rect x="18" y="34" width="44" height="24" rx="6" fill="#fde68a" />
        <path d="M18 38 Q25 46 32 38 T46 38 T62 38 L62 34 Q40 28 18 34 Z" fill="#f8fafc" />
        <circle cx="40" cy="27" r="6" fill="#ef4444" />
        <path d="M40 21 Q44 15 48 18" stroke="#22c55e" strokeWidth="2" fill="none" />
        <circle cx="28" cy="34" r="2.5" fill="#38bdf8" />
        <circle cx="52" cy="34" r="2.5" fill="#38bdf8" />
      </svg>
    );
  }
  if (type === "cookie") {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 rounded-xl bg-gradient-to-br from-purple-900 to-blue-900 p-1.5 shadow-inner">
        <circle cx="34" cy="44" r="18" fill="#f59e0b" />
        <circle cx="28" cy="38" r="2.8" fill="#78350f" />
        <circle cx="39" cy="39" r="2.4" fill="#78350f" />
        <circle cx="33" cy="50" r="3" fill="#78350f" />
        <circle cx="49" cy="36" r="16" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
        <circle cx="44" cy="32" r="2.5" fill="#78350f" />
        <circle cx="53" cy="39" r="2.8" fill="#78350f" />
        <circle cx="48" cy="44" r="2" fill="#78350f" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 rounded-xl bg-gradient-to-br from-indigo-950 to-cyan-900 p-1.5 shadow-inner">
      <rect x="20" y="34" width="40" height="28" rx="4" fill="#38bdf8" />
      <rect x="17" y="28" width="46" height="9" rx="3" fill="#818cf8" />
      <rect x="36" y="28" width="8" height="34" fill="#fde047" />
      <path d="M40 28 C30 16 24 26 40 28 C56 26 50 16 40 28 Z" fill="#fde047" />
    </svg>
  );
}

export default function ProductCard({ item, qty, error, onChangeQty }) {
  return (
    <div className="bg-slate-900/75 border border-indigo-500/30 rounded-2xl p-3.5 shadow-lg backdrop-blur-sm">
      <div className="flex gap-3 items-center">
        <BakeryIllustration type={item.type} />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-sky-100 truncate">{item.name}</h3>
          <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">{item.description}</p>
          <p className="text-sm font-bold text-cyan-400 mt-1">
            ฿{item.price.toLocaleString()} <span className="text-xs font-normal text-slate-400">/ {item.unit}</span>
          </p>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-indigo-500/20 flex items-center justify-between gap-2">
        <span className="text-xs text-indigo-200">จำนวนสั่งจอง</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeQty(item.id, Math.max(0, Number(qty) - 1))}
            className="w-8 h-8 rounded-lg bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-400/30 flex items-center justify-center text-sky-200 active:scale-95 transition"
            aria-label={`ลดจำนวน ${item.name}`}
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="number"
            value={qty}
            onChange={(e) => onChangeQty(item.id, e.target.value)}
            className="w-14 h-8 rounded-lg bg-slate-950 border border-sky-500/40 text-center text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            type="button"
            onClick={() => onChangeQty(item.id, Number(qty) + 1)}
            className="w-8 h-8 rounded-lg bg-sky-600 hover:bg-sky-500 flex items-center justify-center text-white active:scale-95 transition"
            aria-label={`เพิ่มจำนวน ${item.name}`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-rose-300 bg-rose-950/50 border border-rose-500/30 rounded-lg px-2.5 py-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
