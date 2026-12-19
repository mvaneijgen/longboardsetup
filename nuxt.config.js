module.exports = {
  env: { toolVersion: require("./package.json").version.split(".").slice(0, 2).join(".") },
  head: {
    htmlAttrs: { lang: "en" },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1c0137" },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css?family=Barlow+Condensed:400,700|Barlow:400,700&display=swap" },
    ],
  },
  css: ["@/assets/css/main.scss"],
  modules: [["@nuxtjs/google-tag-manager", { id: "GTM-WGLRH9X" }]],
  generate: {
    dir: "docs",
    routes: ["decks", "trucks", "wheels"].flatMap(type => [
      `/setup/${type}`, `/setup/${type}/search`,
    ]),
  },
  loading: {
    color: "#E64",
    height: "8px",
  },
  /*
   ** Build configuration
   */
  build: {
    /*
     ** Run ESLint on save
     */
    extend(config, { isDev, isClient }) {
      if (isDev && isClient) {
        config.module.rules.push({
          enforce: "pre",
          test: /\.(js|vue)$/,
          loader: "eslint-loader",
          exclude: /(node_modules)/,
        });
      }
    },
  },
};
