import { answers } from "../answers/index.js";

export { answers };

export function findAnswer(question) {
  const normalized = question.toLowerCase().trim().replace(/[?!.,]/g, "");

  // Match exact saved phrases first.
  for (const item of answers) {
    if (item.search.some(phrase => normalized === phrase.toLowerCase().trim())) {
      return item.answer;
    }
  }

  // Then allow a known phrase to be included in a longer visitor message.
  for (const item of answers) {
    if (item.search.some(phrase => normalized.includes(phrase.toLowerCase().trim()))) {
      return item.answer;
    }
  }

  return "Hey, listen. We don't answer custom questions unless you're an admin. Please answer the questions people asked this week below.";
}
