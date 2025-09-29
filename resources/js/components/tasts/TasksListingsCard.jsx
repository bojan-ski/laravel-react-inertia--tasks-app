import React from "react";
import { router } from "@inertiajs/react";
import { formatDate } from "../../helper/formateDate";
import TaskCardOptions from "./TaskCardOptions";
import FormSelect from "../form/FormSelect";

function TasksListingsCard({ task }) {
  return (
    <div className="border border-gray-800 rounded-md p-4 hover:shadow-md transition">
      {/* edit or delete task options */}
      <TaskCardOptions task={task} />

      <h4 className="font-semibold mb-3">
        {task?.title}
      </h4>

      <p className="mb-3">
        {task?.description}
      </p>

      <div className="flex items-center justify-between">
        <FormSelect
          name="completed"
          value={task.completed ? "1" : "0"}
          options={{ 1: "Completed", 0: "Pending" }}
          onChange={(e) => router.put(`/tasks/${task.id}/status`, { completed: e.target.value }, { preserveScroll: true })}
        />

        <p className="text-sm font-semibold">
          {formatDate(task?.due_date)}
        </p>
      </div>
    </div>
  );
}

export default TasksListingsCard;
