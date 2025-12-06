# Use Node.js LTS as the base image
FROM node:20

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the app code
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Use environment variable for MongoDB connection
ENV MONGO_URI=mongodb://mongo:27017/nodevault

# Command to start the application
CMD ["node", "main.js"]

