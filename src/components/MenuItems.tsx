import { useUser } from "@clerk/react";
import { menuData } from "../assets/menudata";

import { NavLink } from "react-router-dom";



 const MenuItems = ({ setsidebaropen, setConnectionOpen }: Props) => {

  const { user } = useUser(); // 👈 Clerk user

  return (
    <div className="px-6 text-gray-300 py-1 font-medium flex flex-col gap-4">
      {menuData.map((item, index) => {
        const Icon = item.icon;

        // 🔥 Connections panel
        if (item.name === "Connections") {
          return (
            <div
              key={index}
              onClick={() => {
                setConnectionOpen(true);
                setsidebaropen(false);
              }}
              className="px-3.5 flex items-center gap-3 rounded-xl cursor-pointer hover:bg-gray-50 hover:text-gray-900"
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </div>
          );
        }

        // 🔥 Profile dynamic route
        if (item.name === "Profile") {
          return (
            <div
              key={index}
              onClick={() => {
                if (user?.id) {
                  window.location.href = `/profile/${user.id}`;
                }
                setsidebaropen(false);
              }}
              className="px-3.5 flex items-center gap-3 rounded-xl cursor-pointer hover:bg-gray-50 hover:text-gray-900"
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </div>
          );
        }

        // ✅ Normal routes
        return (
          <NavLink
            key={index}
            to={item.path}
            onClick={() => setsidebaropen(false)}
            className={({ isActive }) =>
              `px-3.5 flex items-center gap-3 rounded-xl ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <Icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        );
      })}
    </div>
  );
};

export default MenuItems