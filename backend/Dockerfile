# Backend Dockerfile (Express API + Firestore)
# Node 22 is required: firebase-admin 14 and @google-cloud/firestore 9 need
# node >= 22. On older Node, npm silently skips @google-cloud/firestore (it is
# an optional dependency of firebase-admin) and the app crashes at startup.
FROM node:22-alpine
WORKDIR /app

# Install production dependencies only
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy source
COPY . .

ENV NODE_ENV=production
EXPOSE 5000
# Render (and most hosts) inject PORT; server.js falls back to 5000 locally
CMD ["node", "src/server.js"]
