const collections = {
  "action-movies": require("../data/action-movies.json"),
  "scifi-movies": require("../data/scifi-movies.json"),
  "comedy-movies": require("../data/comedy-movies.json"),
};

const collectionController = {
  createView(req, res) {
    const categoryKey = req.params.category;
    const collection = collections[categoryKey];
    if (!collection) {
      return res.status(404).render("404", { title: "Not Found" });
    }
    res.render("collection", {
      title: collection.category,
      category: collection.category,
      description: collection.description,
      movies: collection.movies,
    });
  },
};
module.exports = collectionController;
