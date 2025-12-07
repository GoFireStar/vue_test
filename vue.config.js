const { defineConfig } = require('@vue/cli-service')
const path = require('path')
module.exports = defineConfig({
  publicPath: "/vue_test/",
  transpileDependencies: true,
  lintOnSave: false,
  configureWebpack: {
    resolve: {
      alias: {
        '@images': path.resolve(__dirname, 'src/assets/images')
      }
    }
  }
})
