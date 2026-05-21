# ── Stage 1: Build & test ──────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency files first (better layer caching)
COPY package*.json ./
RUN npm ci

# Copy source code
COPY src/ ./src/

# Run tests inside the build stage so the image only gets produced if tests pass
RUN npm test

# ── Stage 2: Production image ──────────────────────────────────────────────────
FROM node:20-alpine AS production

# Create a non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

# Copy only production deps
COPY package*.json ./
RUN npm ci --omit=dev

# Copy source from builder
COPY --from=builder /app/src ./src

# Use the non-root user
USER appuser

EXPOSE 3000

# Health check so Docker (and orchestrators) know when the app is ready
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "src/app.js"]
