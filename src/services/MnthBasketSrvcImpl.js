/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const MnthBasketDaoImpl = require('../daosimplements/MnthBasketDaoImpl');
const MnthBasketDao = require('../daos/MnthBasketDao');


const getMonthBasketItemsList = (reqBody, basket, tokenData, callback) => {
  const qObj = MnthBasketDaoImpl.setMbItemsQuery(reqBody, basket.items, tokenData);
  MnthBasketDao.getMonthBasketItemsList(qObj, callback);
}

module.exports = {
  getMonthBasketItemsList,
};
