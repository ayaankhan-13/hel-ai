import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Layout() {
  const [sidebaropen, setsidebaropen] = useState(false);
  const [connectionOpen , setConnectionOpen]  = useState(false)

  return (
    <div className="flex h-screen">
  
      <Sidebar sidebaropen={sidebaropen} setsidebaropen={setsidebaropen} setConnectionOpen={setConnectionOpen} />

      {/* Mobile Toggle */}
      {sidebaropen ? (
        <X
          className="absolute top-3 right-3 p-2 z-50 bg-white rounded-md shadow w-10 h-10 text-gray-700 sm:hidden cursor-pointer"
          onClick={() => setsidebaropen(false)}
        />
      ) : (
        <Menu
          className="absolute top-3 right-3 p-2 z-50 bg-white rounded-md shadow w-10 h-10 text-gray-700 sm:hidden cursor-pointer"
          onClick={() => setsidebaropen(true)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-6 overflow-auto">
        <Outlet />
      </div>


      {connectionOpen && (
  <div className="fixed inset-0 z-50 flex">

    {/* Dark overlay */}
    <div
      className="absolute inset-0 bg-black/40"
      onClick={() => setConnectionOpen(false)}
    />

    {/* Slide panel */}
    <div className="relative bg-white w-[250px]  lg:w-[400px] h-full shadow-xl transform transition-transform duration-300 translate-x-0">
      
      {/* Header */}
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-semibold text-lg">Search</h2>
        <X
          className="text-xl font-bold"
          onClick={() => setConnectionOpen(false)}
        
          
        />
      </div>

      {/* Content */}
      <div className="p-4  overfloe-x-auto h-[calc(100%-64px)]">
        {/* Yahan tumhara Connectionbar component aayega */}
      </div>

    </div>
  </div>
)}
    </div>
  );
}