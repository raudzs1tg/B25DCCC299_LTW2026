import { PRIZES, MILESTONES } from './data';

export const calcPrize = (correctCount, reason) => {
  if (reason === 'win') {
    return PRIZES[PRIZES.length - 1];
  }

  if (reason === 'stop') {
    return correctCount > 0 ? PRIZES[correctCount - 1] : 0;
  }

  const passedMilestones = MILESTONES.filter((m) => m <= correctCount);
  if (passedMilestones.length === 0) {
    return 0;
  }

  const highestMilestone = passedMilestones[passedMilestones.length - 1];
  return PRIZES[highestMilestone - 1];
};

export const pickHiddenOptions = (correctAnswer, totalOptions = 4) => {
  const wrongIndices = Array.from({ length: totalOptions }, (_, idx) => idx).filter(
    (idx) => idx !== correctAnswer
  );
  const shuffled = [...wrongIndices].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2);
};

export const generateAudienceVotes = (
  correctAnswer,
  hiddenOptions = [],
  totalOptions = 4
) => {
  const visibleWrong = Array.from({ length: totalOptions }, (_, idx) => idx).filter(
    (idx) => idx !== correctAnswer && !hiddenOptions.includes(idx)
  );

  // Đáp án đúng ngẫu nhiên 40-70% (nếu chỉ còn 1 đáp án sai thì >= 51% để luôn cao nhất)
  const minCorrect = visibleWrong.length <= 1 ? 51 : 40;
  const maxCorrect = 70;
  const correctPercent =
    Math.floor(Math.random() * (maxCorrect - minCorrect + 1)) + minCorrect;

  const votes = Array(totalOptions).fill(0);
  votes[correctAnswer] = correctPercent;

  const remaining = 100 - correctPercent;

  if (visibleWrong.length === 1) {
    votes[visibleWrong[0]] = remaining;
    return votes;
  }

  if (visibleWrong.length > 1) {
    let assigned = false;
    while (!assigned) {
      const weights = visibleWrong.map(() => Math.random() + 0.1);
      const weightSum = weights.reduce((sum, w) => sum + w, 0);
      const parts = weights.map((w) => Math.floor((w / weightSum) * remaining));
      const diff = remaining - parts.reduce((sum, v) => sum + v, 0);
      parts[0] += diff;

      const allStrictlyLower = parts.every((v) => v < correctPercent);
      if (allStrictlyLower) {
        visibleWrong.forEach((optIdx, i) => {
          votes[optIdx] = parts[i];
        });
        assigned = true;
      }
    }
  }

  return votes;
};
