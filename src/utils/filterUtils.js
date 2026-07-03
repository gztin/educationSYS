export const ValidRules = {
  NO_EMOJI: "NO_EMOJI",
  ONLY_CHINESE: "ONLY_CHINESE",
};

const ruleRegexMap = {
  [ValidRules.NO_EMOJI]: /\p{Emoji}/u,
  [ValidRules.ONLY_CHINESE]: /[\u4E00-\u9FFF]/,
};

export function validateInput(value, ...rules) {
  let validResult = [];
  for (const rule of rules) {
    const regex = ruleRegexMap[rule];

    if (regex.test(value)) {
      validResult[rule] = true;
    } else {
      validResult[rule] = false;
    }
  }
  return validResult;
}

console.log(
  validateInput("中文", ValidRules.NO_EMOJI, ValidRules.ONLY_CHINESE)
);
console.log(
  validateInput(
    "中文😊😊😂😂😊😊😊🤣🤣",
    ValidRules.NO_EMOJI,
    ValidRules.ONLY_CHINESE
  )
);
