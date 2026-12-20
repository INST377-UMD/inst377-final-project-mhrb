const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/planes', async (req, res) => {
  console.log('Attempting to retrieve plane data given lat, lon, & rad');
  const lat = req.query.lat;
  const lon = req.query.lon;
  const radius = req.query.radius;

  if (!lat || !lon || !radius) {
    res.status(400).json({ message: 'Missing required query parameters: lat, lon, radius' });
    return;
  } else if (radius < 1 || radius > 100) {
    res.status(400).json({ message: 'Radius must be between 1 and 100' });
    return;
  } else if (isNaN(lat) || isNaN(lon) || isNaN(radius)) {
    res.status(400).json({ message: 'Latitude, Longitude, and Radius must be valid numbers' });
    return;
  } else if (lat < -90 || lat > 90) {
    res.status(400).json({ message: 'Latitude must be between -90 and 90' });
    return;
  } else if (lon < -180 || lon > 180) {
    res.status(400).json({ message: 'Longitude must be between -180 and 180' });
    return;
  }

  try {
    const response = await fetch(`https://api.adsb.lol/v2/point/${lat}/${lon}/${radius}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch plane data: ${response.statusText}`);
    }
    const result = await response.json();
    res.json(result);
  } catch (error) {
    console.error('Error fetching plane data:', error);
    res.status(500).json({ message: 'An error occurred while fetching plane data' });
  }
});

app.get('/zip', async (req, res) => {
  console.log('Attempting to retrieve long and lat given zip code');
  const zip = req.query.zip;

  if (!zip) {
    res.status(400).json({ message: 'Missing required query parameter: zip' });
    return;
  } else if (!/^\d{5}$/.test(zip)) {
    res.status(400).json({ message: 'Zip code must be a 5-digit number' });
    return;
  }

  try {
    const response = await fetch(`https://api.zippopotam.us/us/${zip}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch zip code data: ${response.statusText}`);
    }
    const result = await response.json();
    res.json(result);
  } catch (error) {
    console.error('Error fetching zip code data:', error);
    res.status(500).json({ message: 'An error occurred while fetching zip code data' });
  }
});

// app.post('/customer', async (req, res) => {
//   console.log('Attempting to add Customer');
//   console.log(`Request: ${JSON.stringify(req.body)}`);

//   const firstName = req.body.firstName;
//   const lastName = req.body.lastName;
//   const state = req.body.state;

//   if (!isValidStateAbbreviation(state)) {
//     console.log(`State: ${state} is Invalid`);
//     res.statusCode = 400;
//     res.json({
//       message: `${state} is not a valid 2 Letter Abbreviation for a state`,
//     });
//     return;
//   }

//   const { data, error } = await supabase
//     .from('customer')
//     .insert([
//       {
//         customer_first_name: firstName,
//         customer_last_name: lastName,
//         customer_state: state,
//       },
//     ])
//     .select();

//   if (error) {
//     console.log(`Error: ${JSON.stringify(error)}`);
//     res.statusCode = 500;
//     res.json({
//       message: 'An error occurred when attempting to save your data',
//     });
//   } else {
//     console.log(`Saved Data: ${JSON.stringify(data)}`);
//     res.json(data);
//   }
// });

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});