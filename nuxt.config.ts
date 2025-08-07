// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  imports: {
    autoImport: false, //Disable auto import to avoid conflicts with Vue 3.3+ generics
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  // Configs TS to support generics
  typescript: {
    strict: true,
    typeCheck: true,
  },

  modules: ["@nuxtjs/google-fonts"],

  googleFonts: {
    families: {
      Roboto: true,
      "Josefin+Sans": true,
      Lato: [
        { weight: [100, 300], ital: [100] },
        { weight: 900, ital: [900] },
      ],
      Raleway: { wght: [100, 400] },
      "Space+Grotesk": { wght: [300, 400, 500, 600, 700] },
    },
  },

  // Configs Vite to support Vue 3.3+ generics
  vite: {
    vue: {
      script: {
        defineModel: true,
        propsDestructure: true,
      },
    },
  },

  // Ensure compatibility with Vue 3.3+
  vue: {
    compilerOptions: {
      isCustomElement: () => false,
    },
  },
});
