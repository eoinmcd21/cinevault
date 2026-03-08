const express = require("express");
const { engine } = require("express-handlebars");
const welcomeController = require("./controllers/welcomeController");
const dashboardController = require("./controllers/dashboardController");
const collectionController = require("./controllers/collectionController");
const aboutController = require("./controllers/aboutController");

const app = express();

app.engine(".hbs", engine({ extname: ".hbs", defaultLayout: "main" }));
app.set("view engine", ".hbs");
app.set("views", "./views");

app.use(express.static("public"));

app.get("/", welcomeController.createView);
app.get("/dashboard", dashboardController.createView);
app.get("/collection/:category", collectionController.createView);
app.get("/about", aboutController.createView);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`CineVault running on http://localhost:${PORT}`);
});
