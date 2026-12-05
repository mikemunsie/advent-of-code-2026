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
    // Now the squares are rotated which def changes the way I have to think about this...
    // Define the forest in a 2d map
    const rowValues = _input.split("\n");
    const cols = _input.indexOf("\n");
    const treeLocations: { x: number; y: number; }[] = [];
    for (let row = 0; row < rowValues.length; row++) {
      for (let col = 0; col < cols; col++) {
        const item = rowValues[row][col];
        if (item === "#") {
          treeLocations.push({ x: col, y: row });
        }
      }
    }

    // I think I'm just going to brute force starting at each star and create an 
    // array of the next 4 points found. It's not great, but it's something... lol
    // Also, I couldn't remember the formula, I had to look it up.
    function distanceBetweenPoints(x1:number, y1:number, x2:number, y2:number) {
      return (x1 - x2) ** 2 + (y1 - y2) ** 2;
    }

    // Same thing for a square. Yea... my math may need some help.
    function isSquare(
      tree1: { x: number; y: number; }, 
      tree2: { x: number; y: number; },
      tree3: { x: number; y: number; },
      tree4: { x: number; y: number; }
    ) {
      const dists = [
        distanceBetweenPoints(tree1.x, tree1.y, tree2.x, tree2.y),
        distanceBetweenPoints(tree1.x, tree1.y, tree3.x, tree3.y),
        distanceBetweenPoints(tree1.x, tree1.y, tree4.x, tree4.y),
        distanceBetweenPoints(tree2.x, tree2.y, tree3.x, tree3.y),
        distanceBetweenPoints(tree2.x, tree2.y, tree4.x, tree4.y),
        distanceBetweenPoints(tree3.x, tree3.y, tree4.x, tree4.y),
      ];  
      dists.sort((a, b) => a - b);
      return (
        dists[0] > 0 &&
        dists[0] === dists[1] &&
        dists[1] === dists[2] &&
        dists[2] === dists[3] &&
        dists[4] === dists[5]
      );
    }

    // So my implementation broke the browser because it was so slow :( 
    // Obviously why, it was multiple nested for loops, iterating way too many times.
    // I commented out my silly solution here:

    // let squareCount = 0;
    // for (let point1 = 0; point1 < treeLocations.length; point1++) {
    //   for (let point2 = point1; point2 < treeLocations.length; point2++) {
    //     if (point2 === point1) continue;
    //     for (let point3 = point2; point3 < treeLocations.length; point3++) {
    //       if (point3 === point2) continue;
    //       for (let point4 = point3; point4 < treeLocations.length; point4++) {  
    //         if (point4 === point3) continue;            
    //         console.log(point1, point2, point3, point4)
    //         // if (isSquare(treeLocations[point1], treeLocations[point2], treeLocations[point3], treeLocations[point4])) {
    //         //   squareCount++;
    //         // }
    //       }
    //     }
    //   }
    // }
    // return squareCount;

    // So after breaking the browser, I was curious what the actual solution could be. 
    // AI solved this with 0.2ms runtime. Insane.
    const trees = new Set(treeLocations.map((t) => t.x * 1000 + t.y));
    let squareCount = 0;
    for (let i = 0; i < treeLocations.length; i++) {
      const a = treeLocations[i];
      for (let j = i + 1; j < treeLocations.length; j++) {
        const b = treeLocations[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        if ((dx + dy) & 1) continue;
        const c = ((a.x + b.x - dy) / 2) * 1000 + (a.y + b.y + dx) / 2;
        const d = ((a.x + b.x + dy) / 2) * 1000 + (a.y + b.y - dx) / 2;
        if (trees.has(c) && trees.has(d)) squareCount++;
      }
    }
    return squareCount/2;

    // Lesson today (I kinda already figured): AI is better than me at math for sure. Oh my goodness.
    // I did try to do this myself, but clearly I need better math skills.
  },
}

export default puzzle
