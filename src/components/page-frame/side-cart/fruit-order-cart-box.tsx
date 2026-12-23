"use client";

import { useDispatch } from "react-redux";
import { RiDeleteBin6Line } from "react-icons/ri";
import {
  FruitOrderLine,
  removeFruitOrderLine,
} from "@/app/store/fruitOrder/fruitOrderSlice";
import { rialText } from "@/app/fruit-order/catalog";

// ✅ ردیف سفارش عمده داخل کشوی سبد
export default function FruitOrderCartBox({ item }: { item: FruitOrderLine }) {
  const dispatch = useDispatch();

  return (
    <div className="flex py-3 border-b border-light-textGray2 gap-2">
      <figure className="w-[90px] h-[90px] shrink-0 rounded-lg overflow-hidden border bg-white flex items-center justify-center">
        <img src={item.icon} alt="" className="h-14 w-14 object-contain" />
      </figure>
      <div className="flex flex-col justify-between flex-grow text-sm min-w-0">
        <div className="font-semibold text-[15px] break-words">{item.kindName}</div>
        <div className="text-gray-500 break-words">
          {item.varietyNote ? `نوع: ${item.varietyNote}` : "بدون نوع"}
        </div>
        <div className="text-gray-500">
          وزن: <span className="font-medium">{item.kg.toLocaleString("fa-IR")}</span> کیلو
        </div>
        <span className="font-semibold text-[14px]">
          {rialText(item.kg * item.pricePerKg)}
        </span>
      </div>
      <button
        className="flex justify-center items-center hover:text-light-myBrown text-[18px]"
        onClick={() => dispatch(removeFruitOrderLine(item.id))}
      >
        <RiDeleteBin6Line />
      </button>
    </div>
  );
}
