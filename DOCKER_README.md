# 🐳 ShopHealth Assistant - Docker Deployment

This guide explains how to build and run the ShopHealth Assistant in a highly optimized Docker container.

## 📦 Image Optimization Features

-   **Multi-stage build**: Separates build and runtime environments
-   **Alpine Linux**: Uses nginx:alpine for minimal image size (~20MB)
-   **Layer caching**: Optimized for fast rebuilds
-   **Gzip compression**: Enabled for all static assets
-   **Browser caching**: Long-term caching for JS/CSS assets
-   **SPA routing**: Handles client-side routing properly

## 🚀 Quick Start

### Prerequisites

-   Docker installed on your system
-   Google Gemini API key

### Build and Run

```bash
# Clone the repository
git clone <repository-url>
cd shophealth-assistant

# Build the optimized Docker image
docker build -t shophealth-assistant .

# Run with your API key
docker run -p 8080:80 -e GEMINI_API_KEY=your_api_key_here shophealth-assistant
```

### Using Docker Compose

```bash
# Build and run with docker-compose
docker-compose up --build
```

## 🛠️ Build Scripts

Use the provided build scripts for convenience:

**Linux/Mac:**

```bash
chmod +x build-docker.sh
./build-docker.sh
```

**Windows:**

```cmd
build-docker.bat
```

## 🔧 Configuration

### Environment Variables

| Variable         | Description                | Required |
| ---------------- | -------------------------- | -------- |
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅       |
| `NODE_ENV`       | Environment (production)   | ❌       |

### Custom Nginx Configuration

The Dockerfile includes optimized nginx configuration with:

-   Gzip compression for text assets
-   Long-term caching for static files (1 year)
-   SPA routing support
-   Health checks

## 📊 Image Size Comparison

| Method            | Size    | Description                 |
| ----------------- | ------- | --------------------------- |
| Standard Node.js  | ~500MB+ | Full Node.js runtime        |
| **Our Optimized** | ~20MB   | Nginx Alpine + static files |
| Minimal static    | ~15MB   | Could be smaller with Caddy |

## 🔍 Troubleshooting

### Build Issues

```bash
# Clear Docker cache if build fails
docker system prune -f

# Build with no cache
docker build --no-cache -t shophealth-assistant .
```

### Runtime Issues

```bash
# Check container logs
docker logs <container-id>

# Access container shell
docker exec -it <container-id> sh
```

### API Key Issues

-   Ensure your Gemini API key is valid
-   Check the key has proper permissions
-   Verify the key is set correctly in environment variables

## 🏗️ Advanced Usage

### Multi-architecture Builds

```bash
# Build for multiple platforms
docker buildx build --platform linux/amd64,linux/arm64 -t shophealth-assistant .
```

### Development with Hot Reload

```bash
# For development, use the dev stage
docker build --target builder -t shophealth-dev .
docker run -p 3000:3000 -v $(pwd):/app shophealth-dev npm run dev
```

## 📈 Performance Optimizations

1. **Static Asset Caching**: JS/CSS cached for 1 year
2. **Gzip Compression**: Reduces transfer size by ~70%
3. **Minimal Base Image**: Alpine Linux reduces attack surface
4. **Multi-stage Build**: No build dependencies in final image
5. **SPA Routing**: Proper handling of client-side routes

## 🔒 Security Features

-   Non-root user execution
-   Minimal attack surface (Alpine + Nginx only)
-   No sensitive data in image layers
-   Regular base image updates recommended

## 📝 Notes

-   The application uses CDN dependencies for React and Google GenAI
-   All static assets are bundled and optimized by Vite
-   Health checks ensure container is responsive
-   Automatic browser cache headers for optimal performance
