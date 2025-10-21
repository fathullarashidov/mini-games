module.exports = {
  apps: [
    {
      name: 'main-service',
      script: './main-service/dist/server.js',
    },
    {
      name: 'registration-bot-service',
      script: './registration-bot-service/dist/index.js',
    },
    {
      name: 'checker-bot-service',
      script: './checker_bot-service/dist/index.js',
    },
    {
      name: 'game-service',
      script: './game-service/dist/index.js',
    },
  ],

  deploy: {
    production: {
      user: 'ubuntu',
      host: 'your-server-ip',
      ref: 'origin/main',
      repo: 'git@github.com:username/repo.git',
      path: '/var/www/your-project',
      'post-deploy':
        'npm install && npm run build && pm2 reload ecosystem.config.js --env production',
    },
  },
};