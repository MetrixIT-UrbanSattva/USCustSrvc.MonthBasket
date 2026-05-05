/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection, {useUnifiedTopology: true, useNewUrlParser: true});
const Schema = mongoose.Schema;

// --- Begin: Vendor Customers Monthly Baskets Active Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  vndrOrg: {type: String, required: true}, // ref: config.collVndrsOrgs: VNDR0001
  voName: {type: String, required: true}, // Urban Sattva
  voCode: {type: String, required: true}, // US0001

  bType: {type: String, required: true}, // Basket Type: Default(7), Country(6), Zone(5), State(4), District(3), Pincode(2), Mandal(1)
  btSeq: {type: Number, required: true}, // Basket Type Sequence
  bName: {type: String, required: true}, // Basket Name
  filePath: {type: String, required: false}, // Basket Icon Path
  mandal: {type: String, required: false, trim: true}, // Mandal
  jilla: {type: String, required: false, trim: true}, // District
  jillaCode: {type: String, required: false, trim: true}, // District Code
  pincode: {type: String, required: false, trim: true}, // Pincode
  rastr: {type: String, required: false, trim: true}, // State
  rastrCode: {type: String, required: false, trim: true}, // State Code
  zone: {type: String, required: false},
  zoneCode: {type: String, required: false},
  desam: {type: String, required: false, trim: true}, // Country
  desamCode: {type: String, required: false, trim: true}, // Country Code

  hoda: {type: String, required: true}, // Sale to Customer Status: Active, Inactive, Removed
  items: {type: [String], required: true}, // Max 60

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuRakam: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cUserName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuRakam: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uUserName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
});

schema.index({vndrOrg: 1, bType: 1, bName: 1}, {unique: true});
schema.index({delFlag: -1, hoda: 1});
schema.index({btSeq: 1, cDtNum: -1, uDtNum: -1});

module.exports = mongoose.model(config.collCustsMonthBaskets, schema);
// --- End: Vendor Customers Monthly Baskets Active Schema --- //
