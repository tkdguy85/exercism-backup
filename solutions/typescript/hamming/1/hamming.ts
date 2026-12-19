export function compute(left: string, right: string): number {
  if (left.length !== right.length) {
    throw new Error('DNA strands must be of equal length.')
  }

  let hamming = 0
  
  for (let i = 0; i < left.length; i++) {
    const dna_left = left[i]
    const dna_right = right[i]

    if (dna_left !== dna_right) {
      hamming++
    }
  }

  return hamming
}
