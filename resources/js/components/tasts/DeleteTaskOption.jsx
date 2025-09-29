import React from "react";
import { useForm } from "@inertiajs/react";

function DeleteTaskOption({ task }) {
  const { delete: destroy } = useForm({});

  return (
    <button
      className="text-sm p-0.5 rounded-md bg-red-700 hover:bg-red-900 transition cursor-pointer"
      onClick={() => destroy(`/tasks/${task.id}/destroy`)}
    >
      🗑️
    </button>
  );
}

export default DeleteTaskOption;
