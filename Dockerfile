FROM node:18-alpine AS build
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /usr/src/app
# Use simple static server for preview in container (serve)
RUN npm install -g serve
COPY --from=build /usr/src/app/dist ./dist
EXPOSE 5173
CMD ["serve","-s","dist","-l","5173"]
