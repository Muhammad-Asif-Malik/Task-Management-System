import React, { useEffect, useState } from "react";
import Navbar from "../../components/Layout/Navbar";
import TodoServices from "../../Services/TodoServices";
import Spinner from "../../components/Spinner";

const TodoList = () => {
  const [todoStatus, setTodosStatus] = useState("");
  const [filterdTask, setFilterdTask] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allTask, setAllTask] = useState([]);

  // Get user todos
  const userData = JSON.parse(localStorage.getItem("todoapp") || "null");
  const id = userData?.user?.id || null;

  const getUserTask = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const { data } = await TodoServices.getAllTodo(id);
      setAllTask(data?.todos || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserTask();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fetch tasks on mount

  useEffect(() => {
    const incomplete = allTask?.filter((item) => !item.isCompleted);
    const completed = allTask?.filter((item) => item.isCompleted);

    if (todoStatus === "incomplete") setFilterdTask(incomplete);
    else if (todoStatus === "completed") setFilterdTask(completed);
    else setFilterdTask(allTask);
  }, [todoStatus, allTask]);

  return (
    <>
      <Navbar />

      <div className="filter-container">
        <h4>Filter Todos by </h4>
        <div className="filter-group">
          <select
            className="form-select"
            value={todoStatus}
            onChange={(e) => setTodosStatus(e.target.value)}
          >
            <option value="">Select Status</option>
            <option value="incomplete">Incomplete</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="task-wrapper" style={{ position: "relative" }}>
        {/* Spinner overlay */}
        {loading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(255,255,255,0.6)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 10,
            }}
          >
            <Spinner />
          </div>
        )}

        {/* Cards or No Task message */}
        {filterdTask.length === 0 && !loading ? (
          <div
            style={{
              minHeight: "60vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "1.2rem",
              color: "#555",
              flexDirection: "column",
            }}
          >
            No task found 😔
          </div>
        ) : (
          <div className="card-container">
            {filterdTask?.map((task) => (
              <div
                className="card border-primary mb-3 mt-3"
                style={{ maxWidth: "18rem" }}
                key={task._id}
              >
                <div className="card-header">
                  <div className="chead">
                    <h6>{task?.title.substring(0, 10)}</h6>
                    <h6 className={task?.isCompleted ? "task-cmp" : "task-inc"}>
                      {task?.isCompleted ? "Completed" : "Incomplete"}
                    </h6>
                  </div>
                </div>
                <div className="card-body">
                  <h6 style={{ fontWeight: "bold" }}>{task?.title}</h6>
                  <p className="card-text">{task?.description}</p>
                  <h6>Date : {task?.createdAt.substring(0, 10)}</h6>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TodoList;
