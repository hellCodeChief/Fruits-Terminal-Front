"use client";

import { Button, Card, InputNumber, Modal, Tag, Typography } from "antd";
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

// ✅ شبکه آیکون؛ جزئیات رقم و وزن داخل مودال همان میوه
export default function FruitOrderPage() {
  const [kgById, setKgById] = useState<KgMap>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [kept, setKept] = useState(false);
  const openKind = fruitOrderCatalog.find((kind) => kind.id === openId) ?? null;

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
        روی هر میوه بزنید. رقم و وزن حدودی داخل همان پنجره است.
      </Typography.Paragraph>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {fruitOrderCatalog.map((kind) => {
          const pickedKg = lines
            .filter((line) => line.kind.id === kind.id)
            .reduce((sum, line) => sum + line.kg, 0);
          const short = kind.varieties.some((variety) => belowMin(variety, kgById[variety.id] ?? null));
          return (
            <Card
              key={kind.id}
              hoverable
              size="small"
              onClick={() => setOpenId(kind.id)}
              className="min-w-0 cursor-pointer !border !border-neutral-200 text-center shadow-sm"
            >
              <img src={kind.icon} alt="" width={64} height={64} className="mx-auto h-16 w-16" />
              <div className="mt-2 break-words">{kind.name}</div>
              {pickedKg > 0 && <div>{pickedKg.toLocaleString("fa-IR")} کیلو</div>}
              {short && <Typography.Text type="danger">وزن کم است</Typography.Text>}
            </Card>
          );
        })}
      </div>

      <Modal
        open={openKind !== null}
        title={openKind?.name}
        footer={null}
        width="92%"
        style={{ maxWidth: 480 }}
        onCancel={() => setOpenId(null)}
      >
        {openKind && (
          <div className="divide-y divide-neutral-200">
            {openKind.varieties.map((variety) => {
              const kg = kgById[variety.id] ?? null;
              const short = belowMin(variety, kg);
              return (
                <div key={variety.id} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="break-words">{variety.name}</span>
                    {!variety.available && <Tag>امروز نیست</Tag>}
                  </div>
                  <div>هر کیلو حدود {rialText(variety.pricePerKg)}</div>
                  <div>حداقل جعبه {variety.minBoxKg} کیلو</div>
                  {short && (
                    <Typography.Text type="danger">
                      کمتر از حداقل جعبه است. این رقم از {variety.minBoxKg} کیلو سفارش می‌شود.
                    </Typography.Text>
                  )}
                  <InputNumber
                    className="w-full"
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
        )}
      </Modal>

      <Card
        size="small"
        title="جمع همین صفحه"
        className="mt-3 w-full min-w-0 max-w-full !border !border-neutral-200 shadow-sm"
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
        {kept && <div className="mt-2">وزن‌ها روی همین صفحه ماندند. فاکتور و پیامک مرحلهٔ بعد است.</div>}
      </Card>
    </main>
  );
}
