/* const path = require('path');

module.exports = {
  entry: './src/index.js',      // starting point of your app
  output: {
    filename: 'bundle.js',      // output file
    path: path.resolve(__dirname, 'dist'),
    clean: true,                // cleans dist before new build
  },
  mode: 'development',          // can be 'production' later
  module: {
    rules: [
      {
        test: /\.css$/,          // for CSS imports
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};

 */
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'bundle.[contenthash].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    publicPath: '/',            // ensure root path
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/template.html', // your HTML source
      filename: 'index.html',
    }),
  ],
  devServer: {
    static: path.resolve(__dirname, 'dist'), // serve the in-memory dist
    port: 8080,
    open: true,
    hot: true,
  },
};
