// In this file you can configure migrate-mongo

const config = {
  mongodb: {
    url: process.env.MONGO_URI || 'mongodb://localhost:27017/myapp',
    databaseName: 'myapp',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  },

  migrationsDir: 'src/migrations',

  changelogCollectionName: 'changelog',

  lockCollectionName: 'changelog_lock',

  lockTtl: 0,

  migrationFileExtension: '.js',

  useFileHash: false,

  moduleSystem: 'commonjs',
};

module.exports = config;
