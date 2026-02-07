import React, { useEffect, useState } from "react";
import Navbar from "../../components/Layout/Navbar";
import PopModal from "../../components/PopModal";
import TodoServices from "../../Services/TodoServices";
import Card from "../../components/Card/Card";
import Spinner from "../../components/Spinner";

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [allTask, setAllTask] = useState([]);
  const [filteredTask, setFilteredTask] = useState([]);

  // 🔹 Fetch tasks on mount
  useEffect(() => {
    getUserTask();
  }, []);

  const getUserTask = async () => {
    setLoading(true);
    try {
      const { data } = await TodoServices.getAllTodo();
      setAllTask(data?.todos || []);
      setFilteredTask(data?.todos || []);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Search handler
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    if (!query) {
      setFilteredTask(allTask);
      return;
    }

    const filtered = allTask.filter((task) =>
      (task?.title || "").toLowerCase().includes(query),
    );

    setFilteredTask(filtered);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="add-task">
          <h1>Your Task</h1>

          <input
            type="search"
            placeholder="Search your task"
            value={searchQuery}
            onChange={handleSearch}
          />

          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            Create Task <i className="fa-solid fa-plus"></i>
          </button>
        </div>

        <div className="task-wrapper">
          {loading && (
            <div className="spinner-overlay">
              <Spinner />
            </div>
          )}

          {filteredTask.length > 0 ? (
            <Card allTask={filteredTask} getUserTask={getUserTask} />
          ) : (
            !loading && (
              <div className="no-tasks-center">
                <p>No tasks found 😔</p>
              </div>
            )
          )}
        </div>

        {/* 🔹 Create Task Modal */}
        <PopModal
          showModal={showModal}
          setShowModal={setShowModal}
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          getUserTask={getUserTask}
        />
      </div>
    </>
  );
};

export default HomePage;
