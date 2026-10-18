// app/(routes)/products/products-client.tsx
"use client";

import { useDispatch, useSelector } from "react-redux";
import BasketTableCard from "./basket-table-card";
import { RootState } from "@/app/store";
import MyButton from "@/components/button/my-buttons";
import { Divider } from "antd";
import { formatNumber } from "@/components/utils/format-number";
import { removeFruitOrderLine } from "@/app/store/fruitOrder/fruitOrderSlice";
import { rialText } from "@/app/fruit-order/catalog";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function BasketClient() {
  const dispatch = useDispatch();
  const basketData = useSelector((state: RootState) => state.basket);
  const fruitItems = useSelector((state: RootState) => state.fruitOrder.items);
  const fruitTotal = fruitItems.reduce(
    (sum, item) => sum + item.kg * item.pricePerKg,
    0
  );
  const catalogTotal = Number(basketData.finalAmount) || 0;
  const empty = !basketData.items?.length && !fruitItems.length;

  return (
    <div className="c_container">
      <div className="">
        <header className="hidden md:block">
          <div className="flex">
            <div className="border w-5/12  flex justify-center items-center">
              مشخصات محصول
            </div>
            <div className="border w-2/12  flex justify-center items-center">
              قیمت
            </div>
            <div className="border w-2/12  flex justify-center items-center">
              تعداد
            </div>
            <div className="border w-2/12  flex justify-center items-center">
              جمع مبلغ
            </div>
            <div className="border w-1/12  flex justify-center items-center">
              5
            </div>
          </div>
        </header>
        <main className="pb-[70px]">
          {fruitItems.map((item) => (
            <div key={item.id} className="flex flex-wrap border p-2">
              <div className="w-full flex flex-row md:flex-row-reverse justify-between md:justify-end md:w-5/12 items-between">
                <div className="flex flex-col justify-between">
                  <div className="block md:hidden font-bold">مشخصات محصول:</div>
                  <div className="flex flex-col justify-center md:ms-3">
                    <span className="text-light-textGray1">{item.kindName}</span>
                    <span className="text-sm text-gray-500">
                      {item.varietyNote ? `نوع: ${item.varietyNote}` : "بدون نوع"}
                    </span>
                  </div>
                </div>
                <figure className="border w-[100px] h-[100px] flex items-center justify-center bg-white">
                  <img src={item.icon} alt="" className="h-14 w-14 object-contain" />
                </figure>
              </div>
              <div className="w-full flex justify-between md:justify-center items-center md:w-2/12">
                <span className="block md:hidden text-light-textGray1">قیمت:</span>
                <span>{rialText(item.pricePerKg)} / کیلو</span>
              </div>
              <div className="w-full flex justify-between md:justify-center items-center md:w-2/12">
                <span className="block md:hidden text-light-textGray1">وزن:</span>
                <span>{item.kg.toLocaleString("fa-IR")} کیلو</span>
              </div>
              <div className="w-full flex justify-between md:justify-center items-center md:w-2/12">
                <span className="block md:hidden text-light-textGray1">جمع مبلغ:</span>
                <span>{rialText(item.kg * item.pricePerKg)}</span>
              </div>
              <div className="w-full flex justify-end md:justify-center items-center md:w-1/12">
                <button
                  className="hover:text-light-myBrown text-[18px]"
                  onClick={() => dispatch(removeFruitOrderLine(item.id))}
                >
                  <RiDeleteBin6Line />
                </button>
              </div>
            </div>
          ))}
          {basketData.items?.length
            ? basketData.items.map((item: any, index: any) => (
                <BasketTableCard key={item.id || index} item={item} />
              ))
            : null}
          {empty ? <div>سبد خالی است</div> : null}
        </main>
        <footer className="border-4 pt-5 border-light-myGray w-full bg-white fixed bottom-0 right-0">
          <div className="flex w-full md:w-1/2">
            <span className="w-1/2 lg:w-1/3">قیمت کل سبد خرید</span>
            <span className="w-1/2 text-end font-bold lg:w-1/3">
              {fruitItems.length
                ? rialText(catalogTotal + fruitTotal)
                : formatNumber(catalogTotal)}
            </span>
          </div>
          <div className="px-3">
            <Divider style={{ borderColor: "#cccccc" }} plain></Divider>
          </div>
          <div className="flex gap-2">
            <MyButton
              variant="style3"
              text="ادامه خرید"
              width="w-1/2"
              href="/fruit-order"
            />
            <MyButton
              variant="style2"
              text="نهایی کردن خرید"
              width="w-1/2"
              href={basketData.id ? `/basket/checkout/${basketData.id}` : "/fruit-order"}
            />
          </div>
        </footer>
      </div>
    </div>
  );
}
