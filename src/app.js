const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const app = express();

const { connectDB } = require("./config/database");

const User = require("./models/user");

app.use(express.json());

// put dynamic data into DB /signup API

app.post("/signup", async (req, res) => {
  const user = new User(req.body);

  try {
    await user.save();

    res.send("User Added Successfully !!");
  } catch (err) {
    res.status(400).send("Bad Request !");
  }
});

// /user API - find user by email

app.get("/user", async (req, res) => {
  const userEmail = req.body.emailId;

  try {
    const user = await User.find({ emailId: userEmail });

    if (user.length === 0) {
      res.send("user not found");
    } else {
      res.send(user);
    }
  } catch (err) {
    res.status(400).send("somthing went wrong!!");
  }
});

// /feed API - show all db user

app.get("/feed", async (req, res) => {
  try {
    res.send(await User.find({}));
  } catch (error) {
    res.status(400).send("somthing went wrong");
  }
});

// user delete - /delete API

app.delete("/user", async (req, res) => {
  const userId = req.body.userId;

  try {
    const user = await User.findByIdAndDelete(userId);

    res.send({
      message: "User successfully deleted",
      data: user,
    });
  } catch (err) {
    res.status(400).send("somthing went wrong");
  }
});

// Update user data /PATCH data

app.patch("/user", async (req, res) => {
  const userId = req.body.userId;
  const data = req.body;

  try {
    const user = await User.findByIdAndUpdate(userId, data, {
      returnDocument: "before",
    });

    console.log(user);

    res.send("user data updated succsessfully!!");
  } catch (err) {
    res.status(400).send("somthing went wrong!!");
  }
});

connectDB()
  .then(() => {
    console.log("Database connected successfully!");

    app.listen(7777, () => {
      console.log("server is listning on port number = 7777");
    });
  })
  .catch((err) => {
    console.log("Database connection failed!");
  });
