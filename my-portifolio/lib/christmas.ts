export function isChristmasSeason(date: Date) {
  return date.getMonth() === 11 && date.getDate() <= 26
}
