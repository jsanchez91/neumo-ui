module.exports = {
  plugins: [
    require('autoprefixer'),
    require('postcss-import'),
    require('postcss-apply'),
    require('cssnano')({
      preset: 'default',
    }),
  ],
};

