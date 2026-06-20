const UserService = require("../services/userService");

const userService = new UserService();



exports.createUser = async (req, res) => {
  console.log("STEP 1: Controller reached");
  console.log(req.body);

  try {
    const user = await userService.createUser(req.body);

    console.log("STEP 2: User created");

    res.status(201).json(user);
  } catch (error) {
    console.log("ERROR:", error);

    res.status(500).json({
      errorCode: "SERVER_ERROR",
      message: error.message
    });
  }
};


exports.getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(
      req.params.id
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({
      errorCode: "USER_NOT_FOUND",
      message: "User not found"
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await userService.updateUser(
      req.params.id,
      req.body
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({
      errorCode: "USER_NOT_FOUND",
      message: "User not found"
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);

    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      errorCode: "USER_NOT_FOUND",
      message: "User not found"
    });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await userService.getAllUsers();

  res.status(200).json(users);
};