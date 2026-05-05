/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const MnthBasketDao = require('../daos/MnthBasketDao');
const MnthBasketDaoImpl = require('../daosimplements/MnthBasketDaoImpl');
const MnthBasketSrvcImpl = require('./MnthBasketSrvcImpl');

const getMonthBasketList = (reqBody, tData, callback) => {
  const qObj = MnthBasketDaoImpl.setMonthBasketQuery(reqBody, tData.tokenData);
  MnthBasketDao.getMonthBasketList(qObj, (resObj) => {
    if (resObj.status === '200') {
      const basket = resObj.resData.result;
      MnthBasketSrvcImpl.getMonthBasketItemsList(reqBody, basket, tData.tokenData, callback);
    } else {
      callback(resObj);
    }
  });
}

module.exports = {
  getMonthBasketList,
};
