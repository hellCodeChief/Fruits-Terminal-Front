"use client";

import { Button } from "antd";
import type { ReactNode } from "react";

// ✅ کارت مشترک صفحه حساب و زبانه ورود منو؛ سطح روشن روی زمینه صفحه
export function AuthCard({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-md border border-light-textGray2 bg-light-surface p-4">
      {children}
    </div>
  );
}

// ✅ خط زیر فرم؛ فقط واژه‌های پررنگ فرم را عوض می‌کنند
export function AuthSwitchLine({
  mode,
  onShowLogin,
  onShowRegister,
}: {
  mode: "login" | "register";
  onShowLogin: () => void;
  onShowRegister: () => void;
}) {
  return (
    <div className="mt-3 border-t border-light-textGray2 pt-3 text-center">
      {mode === "login" ? (
        <span>
          اکانت ندارید؟{" "}
          <Button
            type="link"
            className="font-bold"
            style={{ height: "auto", padding: 0 }}
            onClick={onShowRegister}
          >
            ثبت‌نام کنید
          </Button>
        </span>
      ) : (
        <span>
          اکانت دارید؟{" "}
          <Button
            type="link"
            className="font-bold"
            style={{ height: "auto", padding: 0 }}
            onClick={onShowLogin}
          >
            وارد شوید
          </Button>
        </span>
      )}
    </div>
  );
}
