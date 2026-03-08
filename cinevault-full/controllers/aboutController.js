const aboutData = require("../data/about.json");

const aboutController = {
  createView(req, res) {
    res.render("about", { title: "About CineVault", app: aboutData });
  },
};
module.exports = aboutController;
