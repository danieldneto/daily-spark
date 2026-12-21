# Stage 1: Build React + Vite
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json* ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Stage 2: Build Java 17 + Spring Boot
FROM maven:3.9-eclipse-temurin-17 AS backend-builder
WORKDIR /app/backend
COPY backend/pom.xml ./
RUN mvn -B dependency:go-offline
COPY backend/src ./src
COPY --from=frontend-builder /app/frontend/dist ./src/main/resources/static
RUN mvn -B clean package -DskipTests

# Stage 3: Runtime enxuto com JRE 17 + SQLite (suporte multi-arch amd64/arm64)
FROM eclipse-temurin:17-jre AS runtime
ENV PORT=42913 \
    DB_PATH=/app/data/dailyspark.db
WORKDIR /app
RUN groupadd -r appgroup && useradd -r -g appgroup appuser \
    && mkdir -p /app/data \
    && chown -R appuser:appgroup /app
COPY --from=backend-builder /app/backend/target/daily-spark-*.jar /app/app.jar
USER appuser
EXPOSE 42913
VOLUME ["/app/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD curl -fsS http://127.0.0.1:${PORT}/api/health >/dev/null || exit 1
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
