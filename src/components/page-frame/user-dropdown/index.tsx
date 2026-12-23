"use client";

import { Dropdown, MenuProps } from "antd";
import { FaRegUser } from "react-icons/fa";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/app/store";
import { logout as logoutRedux } from "@/app/store/user/userSlice";
import { setBasket } from "@/app/store/basket/basketSlice";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { logoutRequest } from "@/components/utils/actionsClient";

// ✅ از lg به بعد لینک‌های مدیریت به منوی کاربر برمی‌گردند
function useFromLg() {
  const [fromLg, setFromLg] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const apply = () => setFromLg(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  return fromLg;
}

const UserDropdown = () => {
  const user = useSelector((state: RootState) => state.user.userInfo);
  const fromLg = useFromLg();

  const dispatch = useDispatch(); // ← اضافه شد
  const router = useRouter(); // ← اضافه شد

  // اگر یوزر لاگین نیست → فقط یک آیتم ورود
  if (!user) {
    const guestItems: MenuProps["items"] = [
      {
        key: "login",
        label: <Link href="/account">ورود</Link>,
      },
    ];

    return (
      <Dropdown
        menu={{ items: guestItems }}
        placement="bottomLeft"
        trigger={["click"]}
        overlayClassName="z-[9999]"
      >
        <button className="p-2 rounded-full hover:bg-gray-100">
          <FaRegUser className="text-[24px]" />
        </button>
      </Dropdown>
    );
  }

  // ✅ زیر lg فقط خروج؛ از lg به بعد همان لینک‌های مدیریت اینجاست
  const userPermission = user?.roles?.[0]?.permissions || [];
  const isGodUser =
    user?.email?.toLowerCase() === process.env.NEXT_PUBLIC_GOD_ADMIN_GMAIL?.toLowerCase() &&
    user?.phone?.trim() === process.env.NEXT_PUBLIC_GOD_ADMIN_NUMBER?.trim();
  const can = (name: string) => isGodUser || userPermission.some((item: { name: string }) => item.name === name);

  const logoutHandler = async () => {
    try {
      await logoutRequest(); // صدا زدن API بک

      Cookies.remove("userInfo");
      Cookies.remove("access_token");

      localStorage.removeItem("access_token");

      dispatch(logoutRedux()); // حذف یوزر از استور

      dispatch(
        setBasket({ id: null, userId: null, status: "open", items: [] })
      ); // ریست سبد خرید

      router.push("/account"); // انتقال به صفحه ورود
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const items: MenuProps["items"] = [];
  // ✅ افزودن بار اول فهرست است
  if (fromLg && can("dailyProduct:create")) {
    items.push({
      key: "addDailyProduct",
      label: <Link href="/dashboard/daily-product">افزودن بار</Link>,
    });
  }
  // ✅ کنار افزودن بار؛ فقط مجوز دیدن سفارش‌ها
  if (fromLg && can("basket:read")) {
    items.push({
      key: "invoices",
      label: <Link href="/dashboard/pre-invoice">سفارش‌ها</Link>,
    });
  }
  if (fromLg && can("product:create")) {
    items.push({
      key: "addProduct",
      label: <Link href="/dashboard/product">افزودن محصول</Link>,
    });
  }
  if (fromLg && can("category:read")) {
    items.push({
      key: "addCategory",
      label: <Link href="/dashboard/category">افزودن دسته بندی</Link>,
    });
  }
  if (fromLg && can("property:read")) {
    items.push({
      key: "addProperty",
      label: <Link href="/dashboard/property">افزودن ویژگی</Link>,
    });
  }
  if (fromLg && can("role:create")) {
    items.push({
      key: "addRole",
      label: <Link href="/dashboard/role">افزودن نقش</Link>,
    });
  }
  if (fromLg && can("user:role-assign")) {
    items.push({
      key: "addUserRole",
      label: <Link href="/dashboard/user">کاربران</Link>,
    });
  }
  // ✅ ورود مهمان، برای کاربر واردشده پروفایل کاربر است
  items.push({
    key: "profile",
    label: <Link href="/account">پروفایل کاربر</Link>,
  });
  items.push({
    key: "logout",
    label: (
      <button className="w-full text-right" onClick={logoutHandler}>
        خروج
      </button>
    ),
  });

  return (
    <Dropdown
      menu={{ items }}
      placement="bottomLeft"
      trigger={["click"]}
      overlayClassName="z-[9999]"
    >
      <button className="p-2 rounded-full hover:bg-gray-100">
        <FaRegUser className="text-[24px]" />
      </button>
    </Dropdown>
  );
};

export default UserDropdown;
