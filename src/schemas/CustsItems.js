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

// --- Begin: Customers Items Active Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  vndrOrg: {type: String, required: true}, // ref: config.collVndrsOrgs: VNDR0001
  voName: {type: String, required: true}, // Urban Sattva
  voCode: {type: String, required: true}, // US0001
  voc: {type: String, required: true}, // ref: config.collVndrsOrgsContracts
  vocCode: {type: String, required: true},

  item: {type: String, required: true}, // ref: config.collVndrsOrgsItems
  itemCode: {type: String, required: true},
  voItem: {type: String, required: true}, // ref: config.collVndrsOrgsItemsUnits
  voiCode: {type: String, required: true}, // Vendor Organizations Item Code

  vibagam: {type: String, required: true}, // Item Section: Regular, Premium(Organic, Natural, etc)
  ipPack: {type: Boolean, default: false}, // Is Premium Package
  samuham: {type: String, required: true}, // Item Group: Premium(Quality), Regular, Organic, Natural, etc...
  vargam: {type: String, required: true}, // Item Category: Pulses, Cereals, Millets, Oils, Spices, Dry Fruits, Powders, Flours
  filters: {type: [String], index: true, required: true}, // upaVargam, rakam, madeCountry, hqMain, maker, make, model
  inSearch: {type: [String], index: true, required: true, trim: true}, // Item Name Search - Multi Language: तूर दाल, కంది పప్పు, Toor Dal, Thoor Dal, Toor Dall, Thoor Dall, Tur Dal, Tur Dall, Thur Dal, Thur Dall, etc...
  icn: {type: String, required: true}, // Item Common Name: Toor Dal
  itemPeru: {type: String, required: true, trim: true}, // Telangana Toor Dal

  hoda: {type: String, required: true}, // Sale to Customer Status: Active, Inactive, Removed
  edDtStr: {type: String, required: false}, // Expected Delivery Date
  filePath: {type: String, required: false}, // File Path Agaist Item
  isBestSeller: {type: Boolean, default: false},
  isAppChoice: {type: Boolean, default: false},
  isAppAssured: {type: Boolean, default: false},
  preference: {type: Number, default: 10},
  iMrp: {type: Number, required: true}, // Item M.R.P.
  minQty: {type: Number, default: 1}, // Customer - Sales Order Minimum Quantity
  maxQty: {type: Number, required: false}, // Customer - Sales Order Maximum Quantity
  isPrice: {type: Number, required: true}, // Item Selling Price - Showing at End Customer
  idp: {type: Number, required: false}, // Item Discount Persontage
  ida: {type: Number, required: false}, // Item Discount Amount

  oName: {type: String, required: false}, // Offer Name
  oCode: {type: String, required: false}, // Offer Code
  oFilePath: {type: String, required: false}, // File Path Agaist Item
  oiMrp: {type: Number, required: false}, // Offer Item M.R.P.
  oMinQty: {type: Number, equired: false}, // Offer Customer - Sales Order Minimum Quantity
  oMaxQty: {type: Number, required: false}, // Offer Customer - Sales Order Maximum Quantity
  oisPrice: {type: Number, required: false}, // Offer Item Selling Price - Showing at End Customer
  oidp: {type: Number, required: false}, // Offer Item Discount Persontage
  oida: {type: Number, required: false}, // Offer Item Discount Amount
  oHoda: {type: String, required: false}, // Offer Status: Active, Inactive
  osDtStr: {type: String, required: false}, // Offer Start Date String
  oeDtStr: {type: String, required: false}, // Offer End Date String

  siCount: {type: Number, default: 0}, // Total Soldout Items Count - 10
  soiCount: {type: Number, default: 0}, // Total Sales Orders Count Against This Item - 4(1st oder 3Qty, 2nd order 2Qty, 3rd - 4Qty, 4th - 1Qty)
  scCount: {type: Number, default: 0}, // Sold Customers Count - 2: Total Sales Orders Count Against This Item - 4(Customer01 - 2orders, Customer02 - 2orders)

  all: [{
    _id: {type: String, required: true}, // ref: config.collCustsItems
    units: {type: String, required: true}, // 500g, 1Kg, 2Kg, 100Pcs, 250g, etc...
    isPrice: {type: Number, required: true}, // Item Selling Price - Showing at End Customer
  }],
  units: {type: String, required: true}, // 500g, 1Kg, 2Kg, 100Pcs, 250g, etc...
  uqapQty: {type: Number, default: 0}, // Items Actual Physically Present Quantity
  uqbQty: {type: Number, default: 0}, // Items Booked Quantity
  uqcQty: {type: Number, default: 0}, // Items Committed Quantity
  uqaaQty: {type: Number, default: 0}, // Items Actual Available Quantity i.e. (actualPhysicalQty - commitQty)

  iTotalRatings: {type: Number, required: false}, // Item Sum of All Ratings
  iRatedUsers: {type: Number, required: false}, // Item Rated Users Count
  iAvgRating: {type: Number, required: false}, // Item Average Rating = iTotalRatings/iRatedUsers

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

schema.index({'$**': 'text'});
schema.index({vndrOrg: 1, voiCode: 1}, {unique: true});
schema.index({vndrOrg: 1, item: 1, itemCode: 1, units: 1}, {unique: true});
schema.index({isBestSeller: 1, isAppChoice: 1, isAppAssured: 1, uqaaQty: 1, iAvgRating: 1});
schema.index({delFlag: -1, hoda: 1, oCode: 1, oHoda: 1});
schema.index({cDtNum: -1, uDtNum: -1, preference: 1, oisPrice: 1, isPrice: 1, siCount: 1});

module.exports = mongoose.model(config.collCustsItems, schema);
// --- End: Customers Items Schema --- //
