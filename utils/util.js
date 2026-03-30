// https://github.com/Leanny/splat3/blob/5f4700aae7784af4903d4c099e356b93a10ca666/coop.html#L206
const caculateScaleProbability = (bossHp, timeLeft, hazardLevel) => {
  const parsedTimeLeft = parseInt(timeLeft, 10) || 0;
  const parsedHazardLevel = parseInt(hazardLevel, 10) || 0;
  const parsedBossHp = parseInt(bossHp, 10) || 0;

  const baseScalesGained = Math.floor((1000 - parsedBossHp) / 125) + 2;
  const bonusScalesGained = parsedBossHp === 0 ? Math.min(3, Math.floor(parsedTimeLeft / 10)) : 0;
  const scalesGained = baseScalesGained + bonusScalesGained;

  const ratio = parsedHazardLevel / 333.0;
  const goldProbability = (ratio * 0.03 * 100).toFixed(4);
  const silverProbability = (100 * (ratio * 0.15 + 0.05)).toFixed(4);

  return {
    expectedScale: scalesGained,
    goldProbability,
    silverProbability,
  };
};

module.exports = {
  caculateScaleProbability,
};
