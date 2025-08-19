FROM node:16-alpine

RUN npm config set target_platform linux-x64

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install && npm cache clean --force
ENV PATH /app/node_modules/.bin:$PATH

COPY . .

RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "start"]