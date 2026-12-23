"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Typography } from "antd";
import { RootState } from "@/app/store";
import { getRequestedBasketsClient } from "@/components/utils/actionsClient";
import PreInvoiceShowTable from "./components/show-table";

// ✅ همان درِ داشبورد: خدا یا مجوز دیدن سفارش‌ها
function canOpenPreInvoice(isGodUser: boolean, permissions: { name: string }[]) {
  return isGodUser || permissions.some((item) => item.name === "basket:read");
}

// ✅ فهرست درخواست‌ها؛ بارگذاری مثل بقیه داشبورد
export default function PreInvoicePage() {
  const user = useSelector((state: RootState) => state.user.userInfo);
  const isGodUser =
    user?.email?.toLowerCase() === process.env.NEXT_PUBLIC_GOD_ADMIN_GMAIL?.toLowerCase() &&
    user?.phone?.trim() === process.env.NEXT_PUBLIC_GOD_ADMIN_NUMBER?.trim();
  const userPermission = useSelector(
    (state: RootState) => state.user.userInfo?.roles[0]?.permissions || []
  );
  const allowed = canOpenPreInvoice(isGodUser, userPermission);
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!allowed) {
      setLoading(false);
      return;
    }

    let cancel = false;
    setLoading(true);
    setError("");

    (async () => {
      try {
        const list = await getRequestedBasketsClient();
        if (!cancel) setRows(Array.isArray(list) ? list : []);
      } catch (err) {
        if (!cancel) {
          setError(err instanceof Error ? err.message : "خواندن سفارش‌ها انجام نشد");
        }
      } finally {
        if (!cancel) setLoading(false);
      }
    })();

    return () => {
      cancel = true;
    };
  }, [allowed]);

  if (!allowed) {
    return <div>به این صفحه دسترسی ندارید</div>;
  }

  if (loading) return <div>در حال بارگذاری سفارش‌ها...</div>;

  return (
    <main className="w-full p-4">
      <Typography.Title level={2}>سفارش‌ها</Typography.Title>
      {error ? (
        <Typography.Text type="danger">{error}</Typography.Text>
      ) : (
        <PreInvoiceShowTable
          dataSource={rows}
          userPermission={userPermission}
          isGodUser={isGodUser}
        />
      )}
    </main>
  );
}
