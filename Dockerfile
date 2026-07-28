# ============================================
# STAGE 1: BUILDER (The Workshop)
# ============================================

# Use Node.js with Alpine Linux (small Linux distro)
FROM node:18-alpine AS builder
# The "AS builder" names this stage

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first
# (Doing this separately for caching - Docker caches this layer)
COPY package*.json ./

# Install ALL dependencies (including dev dependencies for building)
# npm ci is faster and more reliable than npm install
RUN npm ci

# Copy ALL source code
COPY . .

# Build the React app
# Creates the "dist" folder with optimized production files
RUN npm run build

# ============================================
# STAGE 2: PRODUCTION (The Display Case)
# ============================================

# Start fresh with a lightweight Nginx server
FROM nginx:alpine

# Copy ONLY the built files from the first stage
# --from=builder means "take from the first stage"
# /app/dist is where Vite put the built files
# /usr/share/nginx/html is where Nginx serves files from
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration (optional)
# This handles React Router properly
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Port 80 is Nginx's default port
# Railway will map its $PORT to this
EXPOSE 80

# Start Nginx (stays running in foreground)
# "daemon off;" keeps it from running in background
CMD ["nginx", "-g", "daemon off;"]