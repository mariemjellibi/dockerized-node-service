# 1. Base image
FROM node:18-alpine

# 2. Install pnpm
RUN npm install -g pnpm

# 3. Create work directory
WORKDIR /src

# 4. Copy package files first (optimizes caching)
COPY package.json pnpm-lock.yaml* tsconfig.json ./

# 5. Install dependencies
RUN pnpm install

# 6. Copy source code
COPY . .

# 7. Build TypeScript -> JavaScript
RUN pnpm build

# 8. Expose the port
EXPOSE 3000

# 9. Run compiled JS (NOT .ts)
CMD ["node", "dist/server.js"]
