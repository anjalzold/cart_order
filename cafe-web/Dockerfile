from node:22
workdir /app
copy package*.json ./
run npm install
copy . .
RUN TURSO_DATABASE_URL=file:/tmp/build.db TURSO_AUTH_TOKEN=dummy npm run build
expose 3000
cmd ["npm", "start"]

