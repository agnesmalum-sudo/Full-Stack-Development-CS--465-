const mongoose = require('mongoose');
require('../models/travlr');
const Model = mongoose.model('trips');

// GET: Retrieve all trips
const tripsList = async (req, res) => {
    try {
        const q = await Model.find({}).exec();

        return res.status(200).json(q);
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// GET: Retrieve a specific trip by code
const tripsFindByCode = async (req, res) => {
    try {
        const q = await Model.find({
            code: req.params.tripCode
        }).exec();

        if (q.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(q);
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// POST: Add a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Model.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        return res.status(201).json(trip);
    } catch (err) {
        return res.status(400).json({
            message: err.message
        });
    }
};

// PUT: Update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Model.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            { new: true, runValidators: true }
        ).exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);
    } catch (err) {
        return res.status(400).json({
            message: err.message
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};