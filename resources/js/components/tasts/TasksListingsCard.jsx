import React from "react";

function TasksListingsCard({ task }) {
  const formatDate = (dateString) => {
    if (!dateString) return "";

    const [year, month, day] = dateString.split("-");

    return `${day}.${month}.${year}`;
  };

  return (
    <div className="border border-gray-800 rounded-md p-4 hover:shadow-md transition">
      <div className="flex items-center justify-end gap-2 mb-5">
        <button className="text-sm">edit</button>
        <button className="text-sm">delete</button>
      </div>

      <h4 className="font-semibold mb-3">{task?.title}</h4>

      <p className="mb-3">{task?.description}</p>

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{task?.completed ? "done" : "pending"}</p>

        <p className="text-sm font-semibold">{formatDate(task?.due_date)}</p>
      </div>
    </div>
  );
}

export default TasksListingsCard;
