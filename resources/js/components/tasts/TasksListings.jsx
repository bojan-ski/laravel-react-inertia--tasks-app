import React from "react";
import TasksListingsCard from "./TasksListingsCard";

function TasksListings({ tasks }) {
  return (
    <div className="tasks-listings grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
      {tasks.map((task) => (
        <TasksListingsCard
          key={task.id}
          task={task}
        />
      ))}
    </div>
  );
}

export default TasksListings;
