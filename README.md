# GraphQL Reading List

A full-stack demo that lets users create authors and books and browse their relationships through GraphQL.

## Project structure

- `client/` - React 17 frontend with Apollo Client
- `server/` - Express and GraphQL API backed by MongoDB
- `server/models/` - Mongoose models for authors and books
- `server/schema/` - GraphQL types, queries, and mutations

## Requirements

- Node.js 14 or newer
- npm
- A MongoDB Atlas cluster or a local MongoDB instance

## Setup

### 1. Configure the API

Create `server/.env` from the example:

```powershell
Copy-Item server/.env.example server/.env
```

Edit `server/.env` and set `MONGODB_URI` to a valid connection string. Never commit this file. Keep `PORT=4000` unless you also update the client endpoint.

Example format:

```text
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE
PORT=4000
CLIENT_ORIGIN=http://localhost:3000
```

For MongoDB Atlas, create a database user, add `0.0.0.0/0` to the Network Access allow list only if appropriate for your environment, and grant the user access only to the required database.

### 2. Install dependencies

Run these commands from the repository root:

```powershell
cd server
npm install
cd ..\client
npm install
cd ..
```

### 3. Start both applications

Start the API in one terminal:

```powershell
cd server
npm start
```

The GraphQL endpoint and interactive GraphiQL editor will be available at:

- `http://localhost:4000/graphql`

Start the React app in a second terminal:

```powershell
cd client
npm start
```

Open `http://localhost:3000`.

## Optional client configuration

The client uses `http://localhost:4000/graphql` by default. To change it, create `client/.env.local`:

```text
REACT_APP_GRAPHQL_URI=http://localhost:4000/graphql
```

Restart the React development server after changing environment variables.

## Available GraphQL operations

Queries:

- `books`
- `book(id: ID)`
- `authors`
- `author(id: ID)`

Mutations:

- `addAuthor(name: String!, age: Int!)`
- `addBook(name: String!, genre: String!, authorId: ID!)`

## Security and credential handling

Do not place database passwords or API secrets in source files or in `REACT_APP_*` variables, because CRA embeds `REACT_APP_*` values in browser output. Database credentials belong only in `server/.env`.

The repository previously contained a MongoDB credential. It must be considered exposed: rotate the database user's password or replace the database user in MongoDB Atlas, remove the old credential from any deployed configuration, and verify repository history as needed.
