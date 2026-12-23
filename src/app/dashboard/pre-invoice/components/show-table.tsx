"use client";

import { Button, Modal, Table } from "antd";
import type { TableProps } from "antd";
import { useState } from "react";

type RequestUser = {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
};

type RequestItem = {
  product: string;
  quantity: number;
  unitPrice?: number | null;
  rowTotal?: number | null;
};

type RequestRow = {
  id: string;
  user: RequestUser;
  status: string;
  createdAt: string;
  items: RequestItem[];
};

interface Permission {
  name: string;
}

interface Props {
  dataSource: RequestRow[];
  userPermission: Permission[];
  isGodUser: boolean;
}

const statusText: Record<string, string> = {
  requested: "درخواست‌شده",
  open: "باز",
  closed: "بسته",
};

function rialText(amount: number) {
  return `${new Intl.NumberFormat("fa-IR").format(amount)} ریال`;
}

function hasStoredPrice(item: RequestItem) {
  const price = Number(item.unitPrice);
  return Number.isFinite(price) && price > 0;
}

function requesterName(user: RequestUser) {
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  return name || "—";
}

function dateText(value: string) {
  const time = Date.parse(value);
  if (Number.isNaN(time)) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(time);
}

// ✅ همان جدول نقش‌ها: ستون‌ها، عملیات، و مودال جزئیات
export default function PreInvoiceShowTable({
  dataSource,
  userPermission,
  isGodUser,
}: Props) {
  const [detail, setDetail] = useState<RequestRow | null>(null);

  const hasPermission = (permName: string) =>
    isGodUser || userPermission.some((item) => item.name === permName);

  const columns: TableProps<RequestRow>["columns"] = [
    {
      title: "نام درخواست‌کننده",
      key: "name",
      render: (_, row) => requesterName(row.user),
    },
    {
      title: "موبایل",
      key: "phone",
      render: (_, row) => row.user?.phone || "—",
    },
    {
      title: "وضعیت",
      dataIndex: "status",
      key: "status",
      render: (status: string) => statusText[status] || status,
    },
    {
      title: "تاریخ",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: string) => dateText(value),
    },
    {
      title: "عملیات",
      key: "actions",
      render: (_, row) => (
        <>
          <Button onClick={() => setDetail(row)}>جزئیات</Button>
          {hasPermission("basket:change-status") && (
            <Button>تغییر وضعیت</Button>
          )}
        </>
      ),
    },
  ];

  return (
    <>
      <Modal
        title="جزئیات سفارش"
        open={detail !== null}
        centered
        width="calc(100% - 2rem)"
        style={{ maxWidth: 520 }}
        styles={{
          body: { maxHeight: "calc(100dvh - 9rem)", overflowY: "auto" },
        }}
        onCancel={() => setDetail(null)}
        footer={null}
        destroyOnClose
      >
        {detail && (
          <div className="flex flex-col gap-2">
            {detail.items?.length ? (
              detail.items.map((item, index) => (
                <div key={`${detail.id}-${index}`}>
                  {item.product || "—"} — {Number(item.quantity).toLocaleString("fa-IR")}
                  {hasStoredPrice(item) && (
                    <>
                      {" "}
                      — {rialText(Number(item.unitPrice))} — {rialText(Number(item.rowTotal))}
                    </>
                  )}
                </div>
              ))
            ) : (
              <div>قلمی ثبت نشده است.</div>
            )}
          </div>
        )}
      </Modal>
      <div className="overflow-auto">
        <Table
          dataSource={dataSource}
          columns={columns}
          rowKey="id"
          locale={{ emptyText: "سفارشی ثبت نشده است." }}
        />
      </div>
    </>
  );
}
