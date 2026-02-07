import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import TodoServices from "../Services/TodoServices";

const EditTodo = ({ task, setShowModal, getUserTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isCompleted, setIsCompleted] = useState("false"); // store as string for select

  // 🔹 Sync state when task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setIsCompleted(task.isCompleted ? "true" : "false"); // convert boolean to string
    }
  }, [task]);

  const handleClose = () => {
    setShowModal(false);
  };

  const handleSubmit = async () => {
    try {
      if (!title || !description) {
        return toast.error("Please provide title and description");
      }

      const data = {
        title,
        description,
        isCompleted: isCompleted === "true", // convert string to boolean
      };

      await TodoServices.updateTodo(task._id, data);

      toast.success("Task Updated Successfully");
      setShowModal(false);
      getUserTask();
    } catch (error) {
      console.log(error);
      const msg = error?.response?.data?.message || "Update failed";
      toast.error(msg);
    }
  };

  if (!task) return null;

  return (
    <div
      className="modal"
      tabIndex="-1"
      role="dialog"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Update Your Task</h5>
            <button className="btn-close" onClick={handleClose}></button>
          </div>

          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="form-floating mb-3">
              <textarea
                className="form-control"
                id="floatingTextarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
              <label htmlFor="floatingTextarea">Description</label>
            </div>

            <div className="my-3">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={isCompleted}
                onChange={(e) => setIsCompleted(e.target.value)}
              >
                <option value="false">Incomplete</option>
                <option value="true">Completed</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={handleClose}>
              Close
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              UPDATE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;
