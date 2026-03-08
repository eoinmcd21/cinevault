const welcomeController = {
  createView(req, res) {
    res.render("index", { title: "Welcome to CineVault" });
  },
};
module.exports = welcomeController;
