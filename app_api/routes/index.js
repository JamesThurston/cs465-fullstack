const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// Chained route definitions: one line per URL, methods grouped together
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFind)
    .put(tripsController.tripsUpdateTrip)
    .delete(tripsController.tripsDeleteTrip);

module.exports = router;