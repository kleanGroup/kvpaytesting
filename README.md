# Kleanvet Payment
Microservice to control the Payments consuming MONO API 
 [By Danimaxpd](https://github.com/Danimaxpd)

## How to run in your Local Machine

 - Requirements: 
    - Node minimum version 18.15.0 LTS
    - NPM
    - A connection to MongoDB

### Steps

1. Create a `.env` file base on `.env-example` and fill the global environments.
2. To run
    - In your console:
        - `npm i` Install all the dependencies
        - `npx prisma generate` Generate the required client to consume the DB
        - `npx prisma db push` Create or update the schema into the DB
        - `npm run dev` Run a nodejs server in the port configured in the `env` file

### `.ENV` documentation

- **APP**
    - *PORT* Port to run the Fastify project 
    - *APP_JWT_SECRET* string secret for JWT token
    - *APP_JWT_EXPIRES_IN* 1h string value to set the expiration time
    - *APP_VALID_PASS_ID* An ID to allow only the connection if the user has the correct unique ID and time stamp. Check this file `/helpers/global-variables.js`

- **Database**
    - *DB_URL*`mongodb://0.0.0.0:27017/klean-vet-payments-dev` URL string to connect
    - *DB_PORT* Database Port

- **API MONO**
    - *MONO_URL* URL to consume the MONO API
    - *MONO_AUTH* Access key to consume the MONO API
    - *MONO_WHSEC* URL to validate the signature from webhook

### Docker (WIP beta state)

To Start the with docker you only need to follow these steps:
- Create the `.env` file.
- Run docker-compose with the following command `docker compose up -d --build`.
- Login to the mongodb instance.
    - Create the database (in this case dev-database).
- In your local terminal run `npx prisma db push` to create or update the collections.

## API Postman Documentation

[![Run in Postman](https://run.pstmn.io/button.svg)](https://app.getpostman.com/run-collection/3184279-ec3e08e5-4fd8-4253-b50c-d0cff901f6f3?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D3184279-ec3e08e5-4fd8-4253-b50c-d0cff901f6f3%26entityType%3Dcollection%26workspaceId%3D783287a4-e0c4-4743-bff2-280ece78efae#?env%5BLocal-Env%5D=W3sia2V5IjoiYmFzZVVybCIsInZhbHVlIjoiaHR0cDovLzEyNy4wLjAuMTozMDAwIiwiZW5hYmxlZCI6dHJ1ZSwidHlwZSI6ImRlZmF1bHQiLCJzZXNzaW9uVmFsdWUiOiJodHRwOi8vMTI3LjAuMC4xOjMwMDAiLCJzZXNzaW9uSW5kZXgiOjB9XQ==)

Check online:

https://kleanvet-payments.postman.co/workspace/kleanvet-payments-Workspace~783287a4-e0c4-4743-bff2-280ece78efae/collection/3184279-ec3e08e5-4fd8-4253-b50c-d0cff901f6f3?action=share&creator=3184279




## Available Scripts

In the project directory, you can run:

### `npm run dev`

To start the app in dev mode.

### `npm start`

For production mode

### `npm run test`

Run the test cases made in Jest
