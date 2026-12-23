import { useState } from "react";
import LoginComponent from "@/components/account/login/login-component";
import RegisterForm from "@/app/account/register/form";
import { AuthCard, AuthSwitchLine } from "@/components/account/auth-card";

// ✅ همان کارت و خط جابه‌جایی صفحه حساب، داخل زبانه ورود
export default function SideContentLogin() {
  // ✅ پیش‌فرض ورود است
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="h-full overflow-y-auto p-4">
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
  );
}
