/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const MnthBasketCtrlVldtns = require('./MnthBasketCtrlVldtns');
const MnthBasketSrvc = require('../services/MnthBasketSrvc');
const SetRes = require('../SetRes');
const tokens = require('../tokens');
const util = require('../lib/util');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}

const getMonthBasketList = (req, res) => {
  const valdiation = MnthBasketCtrlVldtns.reqValidation(req);
  if (valdiation.flag) {
    const decodeData = tokens.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tokenValidation = MnthBasketCtrlVldtns.tokenValidation(decodeData);
    if (tokenValidation.flag) {
      MnthBasketSrvc.getMonthBasketList(req.body, decodeData, (resObj) => {
        util.sendApiResponse(res, resObj);
      })
    } else {
      const result = tokenValidation.result
      util.sendApiResponse(res, result);
    }
  } else {
    util.sendApiResponse(res, valdiation.result);
  }
}

module.exports = {
  apiServerStatus, getMonthBasketList,
}
