const todoModel = require("../models/todoModel");

// CREATE TODO
const createTodoController = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).send({
        success: false,
        message: "Please provide title and description",
      });
    }

    // Use user id from auth token
    const createdBy = req.user.id;

    const todo = new todoModel({ title, description, createdBy });
    const result = await todo.save();

    res.status(201).send({
      success: true,
      message: "Task created successfully",
      result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in create todo API",
      error,
    });
  }
};

//GET TODO
const getTodoController = async (req, res) => {
  try {
    const userId = req.user.id; // from authMiddleware

    const todos = await todoModel.find({ createdBy: userId });
    res.status(200).send({
      success: true,
      message: "Your Todos",
      todos,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get todo API",
      error,
    });
  }
};

//delete api
const deleteTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).send({
        success: false,
        message: "No todo found with htis id",
      });
    }
    //find id
    const todo = await todoModel.findByIdAndDelete({ _id: id });
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: "No task found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Your Task Has Been Deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error in dlete todo api",
    });
  }
};

//Update todo
const updateTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id; // logged-in user from auth token
    const { title, description, isCompleted } = req.body;

    if (!id) {
      return res.status(400).send({
        success: false,
        message: "Please provide todo ID",
      });
    }

    // Find todo and ensure it belongs to this user
    const todo = await todoModel.findOne({ _id: id, createdBy: userId });
    if (!todo) {
      return res.status(404).send({
        success: false,
        message: "Todo not found or not authorized",
      });
    }

    // Update allowed fields only
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (isCompleted !== undefined) todo.isCompleted = isCompleted;

    const updatedTodo = await todo.save();

    res.status(200).send({
      success: true,
      message: "Task updated successfully",
      todo: updatedTodo,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error updating todo",
      error,
    });
  }
};

module.exports = {
  createTodoController,
  getTodoController,
  deleteTodoController,
  updateTodoController,
};
