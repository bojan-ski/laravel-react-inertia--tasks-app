import React from "react";
import { usePage } from "@inertiajs/react";
import NavLink from "../../global/Navlink";

function DesktopNavbar() {
  const { auth } = usePage().props;

  return (
    <nav
      id="desktop-navbar"
      className="hidden md:block"
    >
      {auth.user && (
        <>
          <NavLink
            label="Tasks"
            link="/tasks"
            linkCss="mx-7 xl:mx-10"
          />
          <NavLink
            label="Profile"
            link="/profile"
            linkCss="mx-7 xl:mx-10"
          />
        </>
      )}
    </nav>
  );
}

export default DesktopNavbar;
