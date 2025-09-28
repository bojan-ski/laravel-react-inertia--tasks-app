import React from "react";
import { useForm } from "@inertiajs/react";

function DeleteAccountOption() {
  const { delete: destroy } = useForm({});
  
  return (
    <div className="text-end">
      <button
        className="text-sm rounded-sm py-1.5 px-4 mx-2 cursor-pointer text-white bg-red-900 hover:bg-red-700 transition"
        onClick={() => destroy("/profile/destroy")}
      >
        Delete account
      </button>
    </div>
  );
}

export default DeleteAccountOption;
