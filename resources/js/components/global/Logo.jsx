import React from "react";
import { Link } from "@inertiajs/react";

function Logo() {
  return (
    <h2 className="text-4xl font-bold">
      <Link href={"/"} className="cursor-pointer">
        App Logo
      </Link>
    </h2>
  );
}

export default Logo;
