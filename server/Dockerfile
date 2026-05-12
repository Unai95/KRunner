FROM eclipse-temurin:21-jre-jammy

# Instalar Node 20
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl ca-certificates gnupg && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

# El JAR precompilado se copia desde la raíz del contexto de build
COPY runner/target/kotlin-local-runner-0.1.0.jar ./kotlin-local-runner.jar

# Dependencias Node del servidor
COPY server/package.json ./
RUN npm install --omit=dev

# Código del servidor
COPY server/server.js server/runner.js server/validation.js ./

EXPOSE 3001
CMD ["node", "server.js"]
