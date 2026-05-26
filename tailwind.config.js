module.exports = {
  corePlugins: {
    preflight: false,
  },
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          'red-hover': '#f40612',
          dark: '#0f0f0f',
          card: '#181818',
          'card-hover': '#2a2a2a',
        },
      },
    },
  },
  plugins: [],
};
