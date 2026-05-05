/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const sObj = { act: 'Active' };
const btObj = { dft: 'Default', cnt: 'Country', st: 'State', dst: 'District' };

const setMonthBasketQuery = (reqBody, tokenData) => {
  const orCndtns = setOrConditions(reqBody);
  const query = { delFlag: false, vndrOrg: tokenData.vid, hoda: sObj.act, $or: orCndtns };
  const project = { items: 1 }, sort = { btSeq: 1, cDtNum: -1 };
  return { query, project, sort };
}

const setMbItemsQuery = (reqBody, itemsData, tokenData) => {
  const vargam = reqBody.itemCategory && reqBody.itemCategory != "all" ? { vargam: reqBody.itemCategory } : {};
  const query = { delFlag: false, vndrOrg: tokenData.vid, ...vargam, hoda: sObj.act, voItem: { $in: itemsData } };
  const sort = { isBestSeller: 1, isAppChoice: 1, isAppAssured: 1, uqaaQty: 1, iAvgRating: 1, cDtNum: -1 };
  return { query, sort };
}

module.exports = {
  setMonthBasketQuery,
  setMbItemsQuery
};

const setOrConditions = (reqBody) => {
  switch (reqBody.bType) {
    case btObj.cnt:
      return [{ bType: btObj.dft }, { desamCode: reqBody.countryCode, bType: btObj.cnt }];
    case btObj.st:
      return [{ bType: btObj.dft }, { desamCode: reqBody.countryCode, bType: btObj.cnt }, { desamCode: reqBody.countryCode, rastrCode: reqBody.stateCode, bType: btObj.st }];
    case btObj.dst:
      return [{ bType: btObj.dft }, { desamCode: reqBody.countryCode, bType: btObj.cnt }, { desamCode: reqBody.countryCode, rastrCode: reqBody.stateCode, bType: btObj.st }, { desamCode: reqBody.countryCode, rastrCode: reqBody.stateCode, jillaCode: reqBody.districtCode, bType: btObj.dst }];
    default:
      return [{ bType: btObj.dft }];
  }
}