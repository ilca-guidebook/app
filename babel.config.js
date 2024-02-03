module.exports = function (api) {
  api.cache(true);

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@/shared': './src/shared',
            '@/screens': './src/screens',
            '@/stores': './src/stores',
            '@/lib': './lib',
            '@/assets': './assets',
          },
        },
      ],
    ],
  };
};
