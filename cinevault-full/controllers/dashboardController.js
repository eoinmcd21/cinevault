const actionMovies = require("../data/action-movies.json");
const scifiMovies = require("../data/scifi-movies.json");
const comedyMovies = require("../data/comedy-movies.json");

const dashboardController = {
  createView(req, res) {
    const collections = [
      { category: "action-movies", title: actionMovies.category, description: actionMovies.description, count: actionMovies.movies.length, icon: "fire" },
      { category: "scifi-movies", title: scifiMovies.category, description: scifiMovies.description, count: scifiMovies.movies.length, icon: "rocket" },
      { category: "comedy-movies", title: comedyMovies.category, description: comedyMovies.description, count: comedyMovies.movies.length, icon: "smile" },
    ];
    res.render("dashboard", { title: "Dashboard", collections: collections });
  },
};
module.exports = dashboardController;
