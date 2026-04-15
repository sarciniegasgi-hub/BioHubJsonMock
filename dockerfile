# Imagen base
FROM node:18

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos
COPY package.json ./
RUN npm install

COPY . .

# Exponer puerto
EXPOSE 8082

# Comando de inicio
CMD ["npm", "start"]