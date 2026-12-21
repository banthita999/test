"use client";

import React, { useMemo, useState } from "react";
import { Sparkles, ShoppingBag, Truck, Store, CheckCircle2, ArrowLeft, Gift } from "lucide-react";
import ProductCard from "../components/ProductCard";

const PRODUCTS = [
  {
    id: "butter-cake",
    name: "เค้กเนยสดปีใหม่ (Butter Cake)",
    description: "หอมเนยแท้ เนื้อนุ่มละมุน แต่งหน้าธีมปีใหม่",
    price: 250,
    unit: "ปอนด์",
    type: "cake",
  },
  {
    id: "butter-cookie",
    name: "คุกกี้เนยสดกล่องของขวัญ",
    description: "กรอบหอมเนยแท้ อบสดใหม่ บรรจุกล่องพรีเมียม",
    price: 150,
    unit: "กล่อง",
    type: "cookie",
  },
  {
    id: "gift-set",
    name: "ชุดของขวัญ STVC New Year Set",
    description: "รวมเค้กเนยสด 1 ปอนด์ + คุกกี้เนย 1 กล่อง พร้อมโบว์",
    price: 380,
    unit: "ชุด",
    type: "gift",
  },
];

export default function HomePage() {
  const [step, setStep] = useState(1); // 1: Order, 2: Summary, 3: Confirmation
  const [quantities, setQuantities] = useState({
    "butter-cake": 1,
    "butter-cookie": 2,
    "gift-set": 0,
  });
  const [errors, setErrors] = useState({});
  const [deliveryMethod, setDeliveryMethod] = useState("pickup"); // pickup | delivery
  const [customerName, setCustomerName] = useState("");
  const [orderCode, setOrderCode] = useState("");

  const handleChangeQty = (id, rawVal) => {
    if (rawVal === "") {
      setQuantities((prev) => ({ ...prev, [id]: "" }));
      setErrors((prev) => ({ ...prev, [id]: "กรุณากรอกจำนวนสินค้า (0 ขึ้นไป)" }));
      return;
    }
    const num = Number(rawVal);
    if (Number.isNaN(num) || num < 0) {
      setQuantities((prev) => ({ ...prev, [id]: rawVal }));
      setErrors((prev) => ({ ...prev, [id]: "จำนวนสินค้าต้องไม่ติดลบ" }));
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setQuantities((prev) => ({ ...prev, [id]: Math.floor(num) }));
  };

  const summary = useMemo(() => {
    let subtotal = 0;
    let totalItems = 0;
    const selectedItems = [];

    for (const p of PRODUCTS) {
      const qty = Math.max(0, Number(quantities[p.id]) || 0);
      if (qty > 0) {
        const lineTotal = qty * p.price;
        subtotal += lineTotal;
        totalItems += qty;
        selectedItems.push({ ...p, qty, lineTotal });
      }
    }

    // Conditional Logic: ยอดรวม >= 500 บาท รับส่วนลด 10%
    const discountRate = subtotal >= 500 ? 0.1 : 0;
    const discount = Math.round(subtotal * discountRate);
    const shippingFee = deliveryMethod === "delivery" && subtotal > 0 ? 50 : 0;
    const grandTotal = subtotal - discount + shippingFee;
    const deposit = Math.round(grandTotal * 0.5);
    const remaining = grandTotal - deposit;

    return {
      subtotal,
      totalItems,
      selectedItems,
      discountRate,
      discount,
      shippingFee,
      grandTotal,
      deposit,
      remaining,
    };
  }, [quantities, deliveryMethod]);

  const hasError = Object.keys(errors).length > 0;

  const handleGoToSummary = () => {
    if (hasError) return;
    if (summary.totalItems === 0) {
      setErrors({ general: "กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้นก่อนดำเนินการต่อ" });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleConfirmOrder = () => {
    const code = "STVC-NY-" + Math.floor(100000 + Math.random() * 900000);
    setOrderCode(code);
    setStep(3);
  };

  return (
    <main className="w-full max-w-[390px] min-h-screen bg-gradient-to-b from-[#1e1b4b] via-[#172554] to-[#0f172a] text-slate-50 shadow-2xl border-x border-indigo-500/20 flex flex-col overflow-x-hidden">
      {/* Header */}
      <header className="px-4 pt-5 pb-4 bg-gradient-to-r from-indigo-950/90 to-sky-950/80 border-b border-indigo-400/20 sticky top-0 z-10 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-sky-400 flex items-center justify-center shadow-lg">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white">STVC New Year Treats</h1>
              <p className="text-[11px] text-sky-300">จองเบเกอรี่เทศกาลปีใหม่ 2569</p>
            </div>
          </div>
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/30">
            หน้า {step}/3
          </span>
        </div>

        {/* Progress Bar */}
        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all ${
                s <= step ? "bg-gradient-to-r from-purple-400 to-sky-400" : "bg-slate-700/60"
              }`}
            />
          ))}
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 p-4 space-y-4">
        {step === 1 && (
          <>
            <div className="bg-gradient-to-r from-purple-900/60 to-sky-900/60 border border-sky-400/30 rounded-2xl p-3 flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-sky-300 shrink-0" />
              <p className="text-xs text-sky-100">
                สั่งซื้อครบ <span className="font-bold text-cyan-300">500 บาทขึ้นไป</span> รับส่วนลดพิเศษทันที <span className="font-bold text-cyan-300">10%</span>
              </p>
            </div>

            <div className="space-y-3">
              {PRODUCTS.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  qty={quantities[item.id]}
                  error={errors[item.id]}
                  onChangeQty={handleChangeQty}
                />
              ))}
            </div>

            {/* Delivery Method */}
            <div className="bg-slate-900/70 border border-indigo-500/30 rounded-2xl p-3.5 space-y-2.5">
              <h2 className="text-xs font-semibold text-indigo-200">เลือกวิธีรับสินค้า</h2>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`p-3 rounded-xl border text-left transition ${
                    deliveryMethod === "pickup"
                      ? "bg-sky-500/20 border-sky-400 text-white"
                      : "bg-slate-950/60 border-indigo-500/20 text-slate-300"
                  }`}
                >
                  <Store className="w-4 h-4 text-sky-300 mb-1" />
                  <p className="text-xs font-semibold">รับที่จุดจำหน่าย</p>
                  <p className="text-[11px] text-slate-400">ฟรี ไม่มีค่าส่ง</p>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`p-3 rounded-xl border text-left transition ${
                    deliveryMethod === "delivery"
                      ? "bg-sky-500/20 border-sky-400 text-white"
                      : "bg-slate-950/60 border-indigo-500/20 text-slate-300"
                  }`}
                >
                  <Truck className="w-4 h-4 text-sky-300 mb-1" />
                  <p className="text-xs font-semibold">จัดส่งถึงที่</p>
                  <p className="text-[11px] text-slate-400">ค่าส่ง 50 บาท</p>
                </button>
              </div>
            </div>

            {errors.general && (
              <p className="text-xs text-rose-300 bg-rose-950/60 border border-rose-500/30 rounded-xl px-3 py-2">
                {errors.general}
              </p>
            )}
          </>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-xs text-sky-300 hover:text-sky-200"
            >
              <ArrowLeft className="w-4 h-4" />
              กลับไปแก้ไขรายการสินค้า
            </button>

            <div className="bg-slate-900/80 border border-indigo-500/30 rounded-2xl p-4 space-y-3">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-sky-400" />
                สรุปรายการสั่งจอง
              </h2>
              <div className="divide-y divide-indigo-500/20">
                {summary.selectedItems.map((item) => (
                  <div key={item.id} className="py-2 flex justify-between items-center text-xs">
                    <div>
                      <p className="text-slate-100 font-medium">{item.name}</p>
                      <p className="text-slate-400">
                        {item.qty} × ฿{item.price.toLocaleString()}
                      </p>
                    </div>
                    <span className="font-semibold text-sky-300">฿{item.lineTotal.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/80 border border-indigo-500/30 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>ยอดรวมสินค้า ({summary.totalItems} ชิ้น)</span>
                <span>฿{summary.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-emerald-300">
                <span>ส่วนลด (เงื่อนไข ≥ 500 ลด 10%)</span>
                <span>-฿{summary.discount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>ค่าจัดส่ง ({deliveryMethod === "pickup" ? "รับที่ร้าน" : "จัดส่ง"})</span>
                <span>฿{summary.shippingFee.toLocaleString()}</span>
              </div>
              <div className="border-t border-indigo-500/30 pt-2 mt-2 flex justify-between text-sm font-bold text-white">
                <span>ยอดชำระสุทธิ</span>
                <span className="text-cyan-300">฿{summary.grandTotal.toLocaleString()}</span>
              </div>
              <div className="bg-indigo-950/80 border border-sky-500/30 rounded-xl p-3 mt-2 space-y-1">
                <div className="flex justify-between text-sky-200 font-semibold">
                  <span>ยอดมัดจำ (50%)</span>
                  <span>฿{summary.deposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>ยอดคงเหลือวันรับสินค้า</span>
                  <span>฿{summary.remaining.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-indigo-500/30 rounded-2xl p-4 space-y-2">
              <label className="text-xs font-medium text-indigo-200 block">ชื่อผู้สั่งจอง (ไม่บังคับ)</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="เช่น นางสาวสมใจ รักเรียน"
                className="w-full h-10 rounded-xl bg-slate-950 border border-sky-500/40 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-slate-900/80 border border-sky-400/40 rounded-2xl p-5 text-center space-y-4 mt-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">ยืนยันคำสั่งจองสำเร็จ!</h2>
              <p className="text-xs text-slate-300 mt-1">
                {customerName ? `คุณ${customerName} ` : ""}ระบบได้บันทึกคำสั่งจองของคุณเรียบร้อยแล้ว
              </p>
            </div>
            <div className="bg-indigo-950/90 border border-indigo-400/30 rounded-xl p-3.5 text-left space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">รหัสคำสั่งซื้อ:</span>
                <span className="font-mono font-bold text-cyan-300">{orderCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">สถานะ:</span>
                <span className="text-amber-300 font-semibold">รอชำระเงินมัดจำ</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">ยอดมัดจำที่ต้องชำระ:</span>
                <span className="font-bold text-white">฿{summary.deposit.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">วิธีรับสินค้า:</span>
                <span className="text-sky-200">{deliveryMethod === "pickup" ? "รับที่จุดจำหน่าย" : "จัดส่งถึงที่"}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 hover:from-purple-500 hover:to-sky-400 text-sm font-bold text-white shadow-lg active:scale-[0.99] transition"
            >
              สั่งจองรายการใหม่
            </button>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      {step === 1 && (
        <footer className="p-4 bg-slate-950/90 border-t border-indigo-500/30 backdrop-blur-md sticky bottom-0">
          <div className="flex items-center justify-between mb-2.5 text-xs">
            <span className="text-slate-300">ยอดสุทธิ ({summary.totalItems} ชิ้น)</span>
            <span className="text-base font-bold text-cyan-300">฿{summary.grandTotal.toLocaleString()}</span>
          </div>
          <button
            type="button"
            onClick={handleGoToSummary}
            disabled={hasError}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 hover:from-purple-500 hover:to-sky-400 disabled:opacity-50 text-sm font-bold text-white shadow-lg active:scale-[0.99] transition"
          >
            ดูสรุปยอดและส่วนลด
          </button>
        </footer>
      )}

      {step === 2 && (
        <footer className="p-4 bg-slate-950/90 border-t border-indigo-500/30 backdrop-blur-md sticky bottom-0">
          <button
            type="button"
            onClick={handleConfirmOrder}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-sky-500 hover:from-purple-500 hover:to-sky-400 text-sm font-bold text-white shadow-lg active:scale-[0.99] transition"
          >
            ยืนยันคำสั่งจอง (มัดจำ ฿{summary.deposit.toLocaleString()})
          </button>
        </footer>
      )}
    </main>
  );
}
