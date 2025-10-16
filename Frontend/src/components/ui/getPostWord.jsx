function getPostWord(count) {
  if (count % 10 === 1 && count % 100 !== 11) return "пост";
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return "поста";
  return "постов";
}

export default getPostWord;