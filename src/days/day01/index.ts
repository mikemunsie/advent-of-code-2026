import type { Puzzle } from '../../types.ts'

const puzzle: Puzzle = {
  day: 1,
  title: 'Day 1: Dusty Shed',
  part1(_input) {
    // What do you get if you multiply together the three IDs which appear most often?
    const numberToOccurences = {} as Record<number, number>;
    _input.split("\n").map(Number).forEach((num) => {
      if (numberToOccurences[num] !== undefined) {
        numberToOccurences[num]++;
        return;
      } 
      numberToOccurences[num] = 0;
    });
    const topCommonIds = Object.keys(numberToOccurences).sort((a,b) => {
      return numberToOccurences[Number(b)] - numberToOccurences[Number(a)];
    }).slice(0,3).map(Number);
    return topCommonIds.reduce((acc, val) => {
      return acc * val;
    }, 1);
  },
  part2(_input) {
    // This time, you'll need to identify the three least common IDs in the list. 
    const numberToOccurences = {} as Record<number, number>;
    _input.split("\n").map(Number).forEach((num) => {
      if (numberToOccurences[num] !== undefined) {
        numberToOccurences[num]++;
        return;
      } 
      numberToOccurences[num] = 0;
    });
    const leastCommonIds = Object.keys(numberToOccurences).sort((a,b) => {
      return numberToOccurences[Number(a)] - numberToOccurences[Number(b)];
    }).slice(0,3).map(Number);
    return leastCommonIds.reduce((acc, val) => {
      return acc * val;
    }, 1);
  },
}

export default puzzle
