/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const CustsMonthBaskets = require('../schemas/CustsMonthBaskets');
const CustsItems = require('../schemas/CustsItems');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const getMonthBasketList = (qObj, cb) => {
  CustsMonthBaskets.find(qObj.query, qObj.project).limit(1).sort(qObj.sort).exec((err, resObj) => {
    if (err) {
      logger.error('Error in daos/MnthBasketDao.js at getMonthBasketList: ' + err);
      const errMsg = SetRes.unKnownErr([]);
      cb(errMsg);
    } else if (resObj && resObj.length) {
      const sucMsg = SetRes.responseData(resObj[0]);
      cb(sucMsg);
    } else {
      const noData = SetRes.noData([]);
      cb(noData);
    }
  });
}

const getMonthBasketItemsList = (qObj, cb) => {
  CustsItems.find(qObj.query).sort(qObj.sort).exec((err, resObj) => {
    if (err) {
      logger.error('Error in daos/MnthBasketDao.js at getMonthBasketList: ' + err);
      const errMsg = SetRes.unKnownErr([]);
      cb(errMsg);
    } else if (resObj && resObj.length > 0) {
      const sucMsg = SetRes.responseData(resObj);
      cb(sucMsg);
    } else {
      const noData = SetRes.noData([]);
      cb(noData);
    }
  });
}

module.exports = {
  getMonthBasketList, getMonthBasketItemsList
}