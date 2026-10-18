"use client";

import { Button, Card, InputNumber, Tag, Typography } from "antd";
import { useMemo, useState } from "react";
import { fruitOrderCatalog, FruitVariety, rialText } from "./catalog";

type KgMap = Record<string, number | null>;

function toKg(value: number | string | null) {
  if (value === null || value === "") return null;
  const amount = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return Math.floor(amount);
}

function varietyById(id: string) {
  for (const kind of fruitOrderCatalog) {
    const variety = kind.varieties.find((item) => item.id === id);
    if (variety) return { kind, variety };
  }
  return null;
}

// ✅ رقم موجود با وزن کمتر از حداقل جعبه در جمع نمی‌آید
function belowMin(variety: FruitVariety, kg: number | null) {
  return variety.available && kg !== null && kg < variety.minBoxKg;
}

// ✅ انتخاب رقم و وزن حدودی؛ فاکتور و پیامک این صفحه نیست
export default function FruitOrderPage() {
  const [kgById, setKgById] = useState<KgMap>({});
  const [kept, setKept] = useState(false);

  const lines = useMemo(() => {
    return Object.entries(kgById).flatMap(([id, kg]) => {
      const found = varietyById(id);
      if (!found || kg === null || !found.variety.available || kg < found.variety.minBoxKg) {
        return [];
      }
      return [{ ...found, kg, total: kg * found.variety.pricePerKg }];
    });
  }, [kgById]);

  const hasShortWeight = fruitOrderCatalog.some((kind) =>
    kind.varieties.some((variety) => belowMin(variety, kgById[variety.id] ?? null))
  );
  const total = lines.reduce((sum, line) => sum + line.total, 0);

  const setKg = (id: string, value: number | string | null) => {
    setKept(false);
    setKgById((current) => ({ ...current, [id]: toKg(value) }));
  };

  return (
    <main className="w-full p-4">
      <Typography.Title level={2}>سفارش خرید میوه</Typography.Title>
      <Typography.Paragraph className="!mb-4">
        از بین میوه‌ها چند رقم را انتخاب کنید و وزن حدودی هر کدام را به کیلو بنویسید. قیمت‌ها
        نمونه هستند. رقمی که امروز نیست بسته است، و وزن از حداقل جعبهٔ همان رقم شروع می‌شود.
      </Typography.Paragraph>

      <div className="flex w-full min-w-0 max-w-full flex-col gap-3">
        {fruitOrderCatalog.map((kind) => (
          <Card
            key={kind.id}
            size="small"
            title={kind.name}
            className="w-full min-w-0 max-w-full !border !border-neutral-200 shadow-sm"
          >
            <div className="divide-y divide-neutral-200">
              {kind.varieties.map((variety) => {
                const kg = kgById[variety.id] ?? null;
                const short = belowMin(variety, kg);
                return (
                  <div
                    key={variety.id}
                    className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="break-words">{variety.name}</span>
                        {!variety.available && <Tag>امروز نیست</Tag>}
                      </div>
                      <div className="min-w-0">هر کیلو حدود {rialText(variety.pricePerKg)}</div>
                      <div className="min-w-0">حداقل جعبه {variety.minBoxKg} کیلو</div>
                      {short && (
                        <Typography.Text type="danger">
                          کمتر از حداقل جعبه است. این رقم از {variety.minBoxKg} کیلو سفارش می‌شود.
                        </Typography.Text>
                      )}
                    </div>
                    <InputNumber
                      className="w-full sm:w-40"
                      addonAfter="کیلو"
                      min={0}
                      step={1}
                      precision={0}
                      controls={false}
                      placeholder="وزن"
                      disabled={!variety.available}
                      status={short ? "error" : ""}
                      value={kg}
                      onChange={(value) => setKg(variety.id, value)}
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        ))}

        <Card
          size="small"
          title="جمع همین صفحه"
          className="w-full min-w-0 max-w-full !border !border-neutral-200 shadow-sm"
        >
          {lines.length === 0 ? (
            <div>هنوز وزنی نوشته نشده.</div>
          ) : (
            <div className="flex flex-col gap-2">
              {lines.map((line) => (
                <div key={line.variety.id} className="min-w-0 break-words">
                  {line.kind.name}، {line.variety.name} — {line.kg.toLocaleString("fa-IR")} کیلو —{" "}
                  {rialText(line.total)}
                </div>
              ))}
              <div className="font-bold">جمع حدودی: {rialText(total)}</div>
            </div>
          )}
          <Button
            className="mt-3"
            type="primary"
            disabled={lines.length === 0 || hasShortWeight}
            onClick={() => setKept(true)}
          >
            وزن‌ها را نگه دار
          </Button>
          {kept && (
            <div className="mt-2">
              وزن‌ها روی همین صفحه ماندند. فاکتور و پیامک مرحلهٔ بعد است.
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}
