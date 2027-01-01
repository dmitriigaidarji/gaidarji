const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

// minify: false keeps the published pages as readable as the files here
const page = (name) =>
  new HtmlWebpackPlugin({
    template: `./${name}`,
    filename: name,
    minify: false,
  });

module.exports = {
  entry: {
    app: "./js/app.js",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    clean: true,
    filename: "./js/app.js",
  },
  plugins: [
    page("index.html"),
    page("projects.html"),
    page("court-replays.html"),
  ],
};
