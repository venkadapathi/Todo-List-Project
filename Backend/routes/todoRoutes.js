const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { task, description ,status } = req.body;

    const todo = await Todo.create({
      task,
      description,
      status
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.get("/listtodo", async (req, res) => {
  try {
    const todos = await Todo.find().sort({
      createdAt: -1,
    });

    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/listtodo/:id", async (req, res) => {
  try {
    const {id} = req.params 
    const todo = await Todo.findById(id)

    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.get("/addtodo/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.put("/updatetodo/:id", async (req, res) => {
  try {
    const { task, description, status } = req.body;

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      {
        task,
        description,
        status,
      },
      { new: true }
    );

    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try { 
    console.log(req,"ghvhg");
    

    await Todo.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Todo Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.get("/status", async (req, res) => {
  try {
    const totalTasks = await Todo.countDocuments();

    const completedTasks =
      await Todo.countDocuments({
        status: "Completed",
      });

    const pendingTasks =
      await Todo.countDocuments({
        status: "Pending",
      });

    res.status(200).json({
      totalTasks,
      completedTasks,
      pendingTasks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});



  

module.exports = router;