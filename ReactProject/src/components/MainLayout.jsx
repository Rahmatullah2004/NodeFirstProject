import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Foter from "./Foter";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="min-h-full flex-1">
        <Outlet />
      </main>
      <Foter />
    </div>
  );
};

export default MainLayout;
