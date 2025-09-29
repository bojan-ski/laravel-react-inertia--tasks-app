import React from "react";
import { Link } from "@inertiajs/react";
import DeleteTaskOption from "./DeleteTaskOption";

function TaskCardOptions({ task }) {
  return (
    <div className="flex items-center justify-end gap-2 mb-5">
      {/* edit link */}
      <Link
        href={`/tasks/${task.id}/edit`}
        className="text-sm p-0.5 rounded-md bg-amber-300 hover:bg-amber-400 transition cursor-pointer"
      >
        📝
      </Link>

      {/* delete task option */}
      <DeleteTaskOption task={task} />
    </div>
  );
}

export default TaskCardOptions;
