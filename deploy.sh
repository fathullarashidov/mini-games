cd /var/www/your-project || exit
git pull origin main
npm install
npm run build
pm2 reload ecosystem.config.js --update-env
echo "✅ Deploy completed!"