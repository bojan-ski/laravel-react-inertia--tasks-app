import React from "react";
import { Link, useForm } from "@inertiajs/react";

function TasksListingsCard({ task }) {
  const { delete: destroy } = useForm({});

  const formatDate = (dateString) => {
    if (!dateString) return "";

    const [year, month, day] = dateString.split("-");

    return `${day}.${month}.${year}`;
  };

  return (
    <div className="border border-gray-800 rounded-md p-4 hover:shadow-md transition">
      <div className="flex items-center justify-end gap-2 mb-5">
        {/* edit link */}
        <Link
          href={`/tasks/${task.id}/edit`}
          className="text-sm p-0.5 rounded-md bg-amber-300 hover:bg-amber-400 transition cursor-pointer"
        >
          📝
        </Link>

        {/* delete task option */}
        <button
          className="text-sm p-0.5 rounded-md bg-red-700 hover:bg-red-900 transition cursor-pointer"
          onClick={() => destroy(`/tasks/${task.id}/destroy`)}
        >
          🗑️
        </button>
      </div>

      <h4 className="font-semibold mb-3">
        {task?.title}
      </h4>

      <p className="mb-3">
        {task?.description}
      </p>

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">
          {task?.completed ? "done" : "pending"}
        </p>

        <p className="text-sm font-semibold">
          {formatDate(task?.due_date)}
        </p>
      </div>
    </div>
  );
}

export default TasksListingsCard;
