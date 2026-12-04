import type { Puzzle } from '../../types.ts'

const puzzle: Puzzle = {
  day: 3,
  title: 'Foggy Forest',
  part1(_input) {

    // Oh boi...
    // Squares are defined by 4 equal distance # in between . 
    // A naive way to start could be to start with a record of all the #'s
    // Get the max length and height of the arena
    // Go backwards until you determine you have all squares completed...
    // or perhaps we can find max distance between #'s (horizontal + vertical)
    // Based on whatever the max distance is, we could just start there...
    // That's problably better and more performant... I dunno 
    // Let's go

    // Iterate through each row, discover the max horizontal distance
    // between hashes and search for squares vertically.
    const rows = _input.split("\n");
    const rowToHash: Array<number[]> = []
    for (let row of rows) {
      const hashPositions: number[] = [];
      let hashFound = row.indexOf("#"); 
      while (hashFound !== -1) {
        hashPositions.push(hashFound);
        hashFound = row.indexOf("#", hashFound+1);
      }
      rowToHash.push(hashPositions)
    }
    
    // I'm not gonna lie, I'm a little tired and my brain came up with this solution at 12:00. 
    // It was fun though, but I may need to look at this later and clean this up.
    // Start at a hash and find all the next horizontal hashes. With each combo, 
    // check vertically for matching combos.
    let squareCount = 0;
    for (let [topRowIndex, topRow] of rowToHash.entries()) {
      for (let [x1Index, x1] of topRow.entries()) {

        // find the hashes to the right of this hash
        const currentRowHashes = topRow.filter((_, i) => i > x1Index);
        
        currentRowHashes.forEach(x2 => {
          rowToHash.forEach((otherRow, otherRowIndex) => {
            if (otherRowIndex === topRowIndex) return;
            if (otherRowIndex - topRowIndex !== x2 - x1) return;
            if (otherRow.indexOf(x1) !== -1 && otherRow.indexOf(x2) !== -1) {
              squareCount++
            }
          })
        })
      }
    }

    return squareCount;        
    
  },
  part2(_input) {
    throw new Error('Not implemented')
  },
}

export default puzzle
