const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

/* GET travel view */
const travel = async (req, res) => {
    // Comment out fs-based data reading, now using API
    // var fs = require('fs');
    // var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

    await fetch(tripsEndpoint, options)
        .then(res => res.json())
        .then(json => {
            res.render('travel', { title: 'Travlr Getaways', trips: json });
        })
        .catch(err => res.status(500).send(err.message));
};

module.exports = {
    travel
};