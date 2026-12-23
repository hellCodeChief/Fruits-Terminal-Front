"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { store } from "@/app/store";
import LoginComponent from "@/components/account/login/login-component";
import RegisterForm from "./register/form";
import { AuthCard, AuthSwitchLine } from "@/components/account/auth-card";

// ✅ همان دکمه‌های سیاه و سفید منو؛ ردیف هم‌عرض کارت
function accountLipClass(active: boolean) {
  return `h-full w-1/2 border flex justify-center items-center duration-300 ${
    active
      ? "bg-light-myBlack text-light-myWhite border-light-myBlack"
      : "bg-light-myWhite text-light-myBlack border-light-textGray2"
  }`;
}

// ✅ میان هدر و نوار پایین؛ اگر فرم بلندتر باشد فقط همین بخش اسکرول می‌شود
function AccountPanel() {
  // ✅ پیش‌فرض ورود است؛ صفحه حساب برای مهمان و کاربر واردشده همین فرم‌هاست
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="flex w-full overflow-y-auto h-[calc(100vh-56px-6rem)] lg:h-[calc(100vh-56px-48px)]">
      <div className="m-auto w-full max-w-md p-4">
        {/* ✅ لب‌ها بالای کارت و هم‌عرض آن */}
        <div className="mb-3 flex h-10 w-full">
          <button type="button" onClick={() => setMode("login")} className={accountLipClass(mode === "login")}>
            ورود
          </button>
          <button type="button" onClick={() => setMode("register")} className={accountLipClass(mode === "register")}>
            ثبت‌نام
          </button>
        </div>
        <AuthCard>
          {/* ✅ همان ارسال ورود یا ثبت‌نام */}
          {mode === "login" ? <LoginComponent /> : <RegisterForm />}
          <AuthSwitchLine
            mode={mode}
            onShowLogin={() => setMode("login")}
            onShowRegister={() => setMode("register")}
          />
        </AuthCard>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Provider store={store}>
      <AccountPanel />
    </Provider>
  );
}
