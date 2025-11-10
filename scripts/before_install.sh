#!/bin/bash
cd /var/www/pintas-client

# install node and npm
curl -sL https://rpm.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install nodejs -y