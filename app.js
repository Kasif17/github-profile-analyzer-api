require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

const githubRoutes =
require("./routes/githubRoutes");

// app.get("/", (req, res) => {
//     res.send("App Working");
// });

app.use("/api/github", githubRoutes);

app.listen(process.env.PORT, () => {

    console.log(
        `Server running on port ${process.env.PORT}`
    );
});