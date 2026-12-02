var express = require('express');
var router = express.Router();

// Import the fortunes from the local JSON file
var fortunes = require('../data/data.json');

/* GET home page. */
router.get('/', function (req, res, next) {

  // Generate a random number based on the number of fortunes in the JSON file
  var randomIndex = Math.floor(Math.random() * fortunes.length);

  // Use the random number to select one fortune from the array
  var selectedFortune = fortunes[randomIndex];

  // Send the selected fortune to our homepage
  res.render('index', {
    title: 'Fortune Cookie',
    fortune: selectedFortune.fortune
  });

});

module.exports = router;
