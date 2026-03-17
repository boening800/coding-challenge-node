# Imagen base Node.js
FROM node:24-alpine

WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar todo el código
COPY . .

# Opcional: exponer el puerto
EXPOSE 8080

# Comando para ejecutar tu app
CMD ["node", "index.js"]