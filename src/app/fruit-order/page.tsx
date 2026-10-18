"use client";

import { Button, Card, Input, InputNumber, Modal, Tag, Typography, message } from "antd";
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store";
import {
  addFruitOrderLine,
  removeFruitOrderLine,
} from "@/app/store/fruitOrder/fruitOrderSlice";
import {
  fruitOrderCatalog,
  kindApproxPrice,
  kindVarietyHint,
  rialText,
} from "./catalog";

function toKg(value: number | string | null) {
  if (value === null || value === "") return null;
  const amount = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return Math.floor(amount);
}

// ✅ شبکه آیکون؛ مودال فقط نوع اختیاری، وزن و افزودن به سبد
export default function FruitOrderPage() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.fruitOrder.items);
  const [openId, setOpenId] = useState<string | null>(null);
  const [varietyNote, setVarietyNote] = useState("");
  const [kg, setKg] = useState<number | null>(null);
  const openKind = fruitOrderCatalog.find((kind) => kind.id === openId) ?? null;
  const openLines = useMemo(
    () => (openKind ? items.filter((item) => item.kindId === openKind.id) : []),
    [items, openKind]
  );

  const total = items.reduce((sum, item) => sum + item.kg * item.pricePerKg, 0);

  const openFruit = (id: string) => {
    setOpenId(id);
    setVarietyNote("");
    setKg(null);
  };

  const closeFruit = () => {
    setOpenId(null);
    setVarietyNote("");
    setKg(null);
  };

  const addToBasket = () => {
    if (!openKind) return;
    const weight = toKg(kg);
    if (weight === null) {
      message.warning("وزن را به کیلو بنویسید");
      return;
    }
    dispatch(
      addFruitOrderLine({
        id: `${openKind.id}-${Date.now()}`,
        kindId: openKind.id,
        kindName: openKind.name,
        icon: openKind.icon,
        varietyNote: varietyNote.trim(),
        kg: weight,
        pricePerKg: kindApproxPrice(openKind),
      })
    );
    message.success("به سبد خرید اضافه شد");
    closeFruit();
  };

  return (
    <main className="w-full p-4">
      <Typography.Title level={2}>سفارش خرید میوه</Typography.Title>
      <Typography.Paragraph className="!mb-4">
        روی هر میوه بزنید، وزن را بنویسید و به سبد بفرستید. نوع رقم اختیاری است.
      </Typography.Paragraph>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {fruitOrderCatalog.map((kind) => {
          const lines = items.filter((item) => item.kindId === kind.id);
          const pickedKg = lines.reduce((sum, item) => sum + item.kg, 0);
          return (
            <Card
              key={kind.id}
              hoverable
              size="small"
              onClick={() => openFruit(kind.id)}
              className={`min-w-0 cursor-pointer text-center shadow-sm ${
                lines.length
                  ? "!border-2 !border-light-primary"
                  : "!border !border-neutral-200"
              }`}
            >
              <img src={kind.icon} alt="" width={64} height={64} className="mx-auto h-16 w-16" />
              <div className="mt-2 break-words">{kind.name}</div>
              {lines.length > 0 && (
                <div className="mt-1 flex flex-col items-center gap-1">
                  <Tag color="green">در سبد</Tag>
                  <div>{pickedKg.toLocaleString("fa-IR")} کیلو</div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <Modal
        open={openKind !== null}
        title={openKind?.name}
        footer={null}
        width="92%"
        style={{ maxWidth: 420 }}
        onCancel={closeFruit}
        destroyOnClose
      >
        {openKind && (
          <div className="flex flex-col gap-3">
            {openLines.length > 0 && (
              <div className="rounded border border-neutral-200 p-3">
                <div className="mb-2 font-medium">همین میوه در سبد</div>
                <div className="flex flex-col gap-2">
                  {openLines.map((line) => (
                    <div
                      key={line.id}
                      className="flex min-w-0 items-start justify-between gap-2"
                    >
                      <div className="min-w-0 break-words">
                        {line.varietyNote || "بدون نوع"} —{" "}
                        {line.kg.toLocaleString("fa-IR")} کیلو
                      </div>
                      <Button
                        type="link"
                        danger
                        className="!px-0"
                        onClick={() => dispatch(removeFruitOrderLine(line.id))}
                      >
                        حذف
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="mb-1">نوع {openKind.name} (اختیاری)</div>
              <Input
                value={varietyNote}
                placeholder={kindVarietyHint(openKind)}
                onChange={(event) => setVarietyNote(event.target.value)}
                allowClear
              />
            </div>

            <div>
              <div className="mb-1">وزن</div>
              <InputNumber
                className="w-full"
                addonAfter="کیلو"
                min={1}
                step={1}
                precision={0}
                controls={false}
                placeholder="چند کیلو؟"
                value={kg}
                onChange={(value) => setKg(toKg(value))}
              />
            </div>

            <Button type="primary" block onClick={addToBasket}>
              افزودن به سبد خرید
            </Button>
          </div>
        )}
      </Modal>

      <Card
        size="small"
        title="سبد همین صفحه"
        className="mt-3 w-full min-w-0 max-w-full !border !border-neutral-200 shadow-sm"
      >
        {items.length === 0 ? (
          <div>هنوز چیزی در سبد نیست.</div>
        ) : (
          <div className="flex flex-col gap-2">
            {items.map((line) => (
              <div
                key={line.id}
                className="flex min-w-0 items-start justify-between gap-2"
              >
                <div className="min-w-0 break-words">
                  {line.kindName}
                  {line.varietyNote ? `، ${line.varietyNote}` : ""} —{" "}
                  {line.kg.toLocaleString("fa-IR")} کیلو —{" "}
                  {rialText(line.kg * line.pricePerKg)}
                </div>
                <Button
                  type="link"
                  danger
                  className="!px-0 shrink-0"
                  onClick={() => dispatch(removeFruitOrderLine(line.id))}
                >
                  حذف
                </Button>
              </div>
            ))}
            <div className="font-bold">جمع حدودی: {rialText(total)}</div>
          </div>
        )}
      </Card>
    </main>
  );
}
