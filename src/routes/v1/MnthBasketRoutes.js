/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const MnthBasketCtrl = require('../../controllers/MnthBasketCtrl');

module.exports.controller = (app) => {
  app.get('/', MnthBasketCtrl.apiServerStatus);

  app.post('/kmvc/month/basket/items', MnthBasketCtrl.getMonthBasketList);
}
