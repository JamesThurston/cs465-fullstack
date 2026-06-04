const mongoose = require('mongoose');
const Trip = require('./travlr');
const fs = require('fs');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

mongoose.connect(dbURI)
    .then(async () => {
        console.log(`Mongoose connected to ${dbURI}`);
        await Trip.deleteMany({});
        console.log('Trips collection cleared');
        const docs = await Trip.insertMany(trips);
        console.log(`${docs.length} trips inserted`);
        await mongoose.connection.close();
        console.log('Connection closed');
    })
    .catch(err => {
        console.log('Error: ', err);
    });