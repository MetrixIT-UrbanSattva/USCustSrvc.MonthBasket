/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');

const userType = 'VC User';

const reqValidation = (req) => {
  if (!req.headers.kmvcatoken) {
    const requireToken = SetRes.requireToken();
    return { flag: false, result: requireToken };
  } else if(!req.body.bType || (req.body.bType === 'Country' && !req.body.countryCode)
    || (req.body.bType === 'State' && (!req.body.countryCode || !req.body.stateCode))
    || (req.body.bType === 'District' && (!req.body.countryCode || !req.body.stateCode || !req.body.districtCode))) {
    const mandatory = SetRes.mandatory();
    return { flag: false, result: mandatory };
  } else {
    return { flag: true };
  }
}
const tokenValidation = (decodeData) => {
  if (!decodeData) {
    const invalidToken = SetRes.invalidToken();
    return { flag: false, result: invalidToken };
  } else if (decodeData.isExpired) {
    const expireToken = SetRes.expireToken();
    return { flag: false, result: expireToken };
  } else if (decodeData.tokenData && decodeData.tokenData.ur !== userType) {
    const invalidUser = SetRes.invalidUser();
    return { flag: false, result: invalidUser };
  } else {
    return { flag: true };
  }
}

module.exports = {
  reqValidation, tokenValidation, 
}