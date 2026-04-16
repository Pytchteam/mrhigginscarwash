# Stage 1: Build the React application
FROM node:20-slim AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code and build
COPY . .
RUN npm run build

# Stage 2: Serve the application with Node & Express
FROM node:20-slim

WORKDIR /app

# Only copy the necessary files from the build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./
COPY --from=build /app/server.js ./

# Install production dependencies only
RUN npm install --production

# Expose the port (Cloud Run will provide PORT env var)
EXPOSE 8080

# Start the server
CMD ["node", "server.js"]
