const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema/schema');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Allow requests from the React development server.
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000'
}));

const mongoUri = process.env.MONGODB_URI;
const port = process.env.PORT || 4000;

if (!mongoUri) {
    throw new Error('MONGODB_URI is required. Copy server/.env.example to server/.env and configure it.');
}

app.use('/graphql', graphqlHTTP({
    schema,
    graphiql: true
}));

mongoose.connect(mongoUri, {
    useUnifiedTopology: true,
    useNewUrlParser: true,
    useFindAndModify: false
}).then(() => {
    console.log('Connected to MongoDB');

    app.listen(port, () => {
        console.log(`GraphQL server listening at http://localhost:${port}/graphql`);
    });
}).catch((error) => {
    console.error('Unable to connect to MongoDB:', error.message);
    process.exit(1);
});