const { caculateScaleProbability } = require('../../utils/util');

// index.js
Page({
  data: {
    timeLeft: '0',
    hazardLevel: '0',
    bossHp: '1000',

    expectedScale: '0',
    goldProbability: '0',
    silverProbability: '0',
  },

  onShow: function() {
    this.updateScaleProbability();
  },

  updateScaleProbability() {
    this.setData(
      caculateScaleProbability(
        this.data.bossHp,
        this.data.timeLeft,
        this.data.hazardLevel
      )
    );
  },

  bindTimeLeftInput(e) {
    this.setData({
      timeLeft: e.detail.value,
    });
    this.updateScaleProbability();
  },
  bindHazardLevelInput(e) {
    this.setData({
      hazardLevel: e.detail.value,
    });
    this.updateScaleProbability();
  },
  bossHpSilderChange(e) {
    this.setData({
      bossHp: e.detail.value,
    });
    this.updateScaleProbability();
  }
});
