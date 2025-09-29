import React from "react";
import { Link, router } from "@inertiajs/react";
import FormSelect from "../../components/form/FormSelect";
import NoDataMessage from "../../components/global/NoDataMessage";
import TasksListings from "../../components/tasts/TasksListings";
import Pagination from "../../components/tasts/Pagination";

function Index({ userTasks, filters }) {
  const handleFilterChange = (e) => {
    router.get("/tasks", { status: e.target.value }, { preserveState: true });
  };

  return (
    <div className="user-tasks-page mt-10">
      {/* filter tasks & create new task */}
      <section className="flex items-center justify-between mb-5">
        {/* filter */}
        <FormSelect
          name="select"
          value={filters.status || "all"}
          options={{ 1: "Completed", 0: "Pending", all: "All" }}
          onChange={handleFilterChange}
        />

        {/* create new task */}
        <Link
          href={"/tasks/create"}
          className="btn font-bold text-white border px-4 py-2 rounded-md bg-amber-400 hover:bg-amber-500 transition cursor-pointer"
        >
          +
        </Link>
      </section>

      {/* tasks listings container */}
      <section className="user-tasks-list mb-10">
        {userTasks.length == 0 ? (
          <NoDataMessage message="You have no tasks" />
        ) : (
          <>
            <TasksListings tasks={userTasks.data} />

            <Pagination links={userTasks.links} />
          </>
        )}
      </section>
    </div>
  );
}

export default Index;
