#!/bin/bash

# navigate to app folder
cd /var/www/pintas-client

npm i
npm install -g serve
npm install -g pm2
pm2 delete pintas-client
pm2 start "npm run preview -- --port 5501" --name "pintas-client"
