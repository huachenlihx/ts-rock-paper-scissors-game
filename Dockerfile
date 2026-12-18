# syntax=docker/dockerfile:1

# -- Stage 1: build stage: install everything, type-check and bundle --
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# -- Stage 2: runtime stage: production deps + compiled output only --
FROM node:24-alpine AS runtime

ENV NODE_ENV=production

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist

# Never run as root inside the container.
USER node

CMD ["node", "dist/index.js"]
