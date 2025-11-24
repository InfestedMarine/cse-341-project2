const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Movies & Watchers API',
        description: 'API for movies and watchers collections'
    },
    host: 'localhost:3000',
    schemes: ['http']
};

const outputFile = './swagger.json';
const endpointFiles = ['./routes/index.js']

swaggerAutogen(outputFile, endpointFiles, doc);
