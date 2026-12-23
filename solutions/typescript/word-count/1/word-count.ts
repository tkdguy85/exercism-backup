export function count(subtitle: string) {
  const word = subtitle.toLowerCase()
  const regex = /[a-z0-9]+('[a-z]+)?/g
  const cleanWord = word.match(regex) ?? []
  const counts = new Map<string, number>()

  for (const item of cleanWord) {
    let num = counts.get(item) ?? 0
    counts.set(item, num + 1)
  }

  return counts
}
