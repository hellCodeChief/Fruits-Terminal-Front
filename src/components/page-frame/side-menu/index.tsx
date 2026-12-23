import { RiMenu3Fill } from "react-icons/ri";
import { FiUser } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Cookies from "js-cookie";
import { Typography } from "antd";
import type { RootState } from "@/app/store";
import { AuthCard } from "@/components/account/auth-card";
import SideContentLogin from "./login";
import SideContentMenu from "./menu";

// ✅ همان کوکی userInfo که ورود با JSON.stringify می‌نویسد
function readUserInfoCookie() {
  const raw = Cookies.get("userInfo");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { firstName?: string; lastName?: string; phone?: string };
  } catch {
    return null;
  }
}

export default function MenuSideContent() {
  const [isMenu, setIsMenu] = useState(true);
  // ✅ همان شرط کاربرِ دکمه خروج
  const user = useSelector((state: RootState) => state.user.userInfo);
  const [profile, setProfile] = useState<ReturnType<typeof readUserInfoCookie>>(null);

  useEffect(() => {
    // ✅ نام و تلفن فقط از کوکی موجود خوانده می‌شود
    setProfile(user ? readUserInfoCookie() : null);
  }, [user]);

  const name = [profile?.firstName, profile?.lastName].filter(Boolean).join(" ");

  return (
    <div className="w-full h-full flex flex-col">
      <header className="flex h-[55px]">
        <button
          onClick={() => setIsMenu(true)}
          className={`w-full h-full border flex justify-center items-center duration-300 ${
            isMenu
              ? "bg-light-myBlack text-light-myWhite border-light-myBlack"
              : "bg-light-myWhite text-light-myBlack border-light-textGray2"
          }`}
        >
          <RiMenu3Fill className="text-[24px]" />
          <span className="pb-1 ps-3">منو</span>
        </button>
        <button
          onClick={() => setIsMenu(false)}
          className={`w-full h-full border border-light-textGray2 flex justify-center items-center duration-300 ${
            isMenu
              ? "bg-light-myWhite text-light-myBlack border-light-textGray2"
              : "bg-light-myBlack text-light-myWhite border-light-myBlack"
          }`}
        >
          <FiUser className="text-[24px]" />
          <span className="pb-1 ps-3">{user ? "پروفایل کاربر" : "ورود"}</span>
        </button>
      </header>
      {/* ✅ فرم بلند داخل زبانه ورود اسکرول شود، نه کل صفحه */}
      <main className="min-h-0 flex-grow relative overflow-hidden">
        {/* SIDE MENU Content */}
        {isMenu && <SideContentMenu />}
        {/* ✅ مهمان فرم ورود؛ کاربر واردشده فقط پروفایل همین زبانه */}
        {!isMenu && !user && <SideContentLogin />}
        {!isMenu && user && (
          <div className="h-full overflow-y-auto p-4">
            <AuthCard>
              <Typography.Title level={4} style={{ textAlign: "center", marginTop: 0 }}>
                پروفایل کاربر
              </Typography.Title>
              {name ? <p className="text-center">{name}</p> : null}
              {profile?.phone ? <p className="text-center">{profile.phone}</p> : null}
            </AuthCard>
          </div>
        )}
      </main>
    </div>
  );
}
