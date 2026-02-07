import React, { useState } from "react";
import EditTodo from "../EditTodo";
import toast from "react-hot-toast";
import TodoServices from "../../Services/TodoServices";

const Card = ({ allTask, getUserTask }) => {
  const [editTask, setEditTask] = useState(null);

  const handleEdit = (task) => setEditTask(task);

  const handleDelete = async (id) => {
    try {
      await TodoServices.deleteTodo(id);
      toast.success("Task Deleted Successfully");
      getUserTask();
    } catch (error) {
      console.log(error);
      const msg =
        error?.response?.data?.message || error?.message || "Delete failed";
      toast.error(msg);
    }
  };

  return (
    <>
      <div className="card-container">
        {allTask.map((task) => (
          <div
            className="card border-primary mb-3 mt-3"
            style={{ maxWidth: "18rem" }}
            key={task._id}
          >
            <div className="card-header">
              <div className="chead">
                <h6>{task.title.substring(0, 10)}</h6>
                <h6 className={task.isCompleted ? "task-cmp" : "task-inc"}>
                  {task.isCompleted ? "Completed" : "Incomplete"}
                </h6>
              </div>
            </div>

            <div className="card-body">
              <h6 style={{ fontWeight: "bold" }}>{task.title}</h6>
              <p>{task.description}</p>
              <h6>Date : {task.createdAt.substring(0, 10)}</h6>
            </div>

            <div className="card-footer bg-transparent border-primary">
              <button
                className="btn btn-warning"
                onClick={() => handleEdit(task)}
              >
                <i className="fa-solid fa-pen-to-square"></i>
              </button>

              <button
                className="btn btn-danger ms-2"
                onClick={() => handleDelete(task._id)}
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* SINGLE modal outside map */}
      {editTask && (
        <EditTodo
          task={editTask}
          setShowModal={(val) => !val && setEditTask(null)} // closes modal safely
          getUserTask={getUserTask}
        />
      )}
    </>
  );
};

export default Card;
