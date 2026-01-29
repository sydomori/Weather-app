const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode:"development",
  entry:"./src/scripts/index.js",
  output:{
    filename: "main.js",
    path: path.resolve(__dirname,"dist"),
    clean:true
  },
  plugins:[
    new HtmlWebpackPlugin({
      template:"./src/weather-app.html",
    })
  ],
  module:{
    rules:[
    {
      test:/\.css$/i,
      use:["style-loader","css-loader"]
    },
    {
      test:/\.(png|svg|jpg|jpeg|gif)$/i,
      type:"asset/resource"
    },
    {
      test:/\.html$/i,
      loader:"html-loader"
    }
   ]
  },
  devtool:"eval-source-map",
  devServer:{
    watchFiles:["./src/template.html","./src/styles/style.css","./src/scripts/index.js"],
  }
}