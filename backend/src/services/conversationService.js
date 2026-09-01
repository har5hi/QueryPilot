import prisma from "../prisma.js";

const FOLLOW_UP_WORDS = [
  "now",
  "only",
  "also",
  "them",
  "those",
  "these",
  "their",
  "same",
  "previous",
  "instead",
  "exclude",
  "include",
  "add",
  "remove",
  "sort",
  "order",
  "filter",
  "limit",
  "top",
  "highest",
  "lowest",
  "greater",
  "less",
  "more",
  "under",
  "above"
];

export function isFollowUp(question) {
  const q = question.toLowerCase();

  return FOLLOW_UP_WORDS.some(word => q.includes(word));
}

export async function getPreviousQuery(userId) {

  return await prisma.queryHistory.findFirst({
    where: {
      userId
    },
    orderBy: {
      createdAt: "desc"
    }
  });

}