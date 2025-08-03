const request = require ('supertest');
require('dotenv').config();
const path = require('path');

const BASE_URL = `HTTP://localhost:${process.env.PORT || 5000}`;