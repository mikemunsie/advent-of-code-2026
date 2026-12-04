import type { Puzzle } from '../../types.ts'

const puzzle: Puzzle = {
  day: 2,
  title: 'Fulminating Farmland',
  part1(_input) {
    console.log("Why again")
    // The robot has a program (your puzzle input) which tells it 
    // which color of waypoint to go to next. The robot always goes to the very 
    // next waypoint of the indicated color. So, if the robot were at a red waypoint, 
    // an instruction of o would cause it to travel a distance of 1 (to the waypoint 
    // directly in front of it), while an instruction of r would cause it to travel a 
    // distance of 6 before it found the next red waypoint.

    // A robot with program roygbv would travel a total distance of 11.
    // A robot with program vbgyor would travel a total distance of 30.
    // A robot with program vvvvvv would travel a total distance of 35.

    const waypoint = "roygbv";

    function getDistance(program: string = "") {
      let path = waypoint.slice(1); // begin after the first r
      let totalDistance = 0;
      const colors = program.split("");
      let nextColor = colors.splice(0,1)

      while (nextColor.length) {
        let startingDistance = totalDistance;
        while (true) {
          let colorFound = path.indexOf(nextColor[0], totalDistance);
          if (colorFound === -1) {
            path+=waypoint
          } else {
            totalDistance+=(colorFound + 1) - startingDistance
            break;
          }
        }
        nextColor = colors.splice(0,1);
      }
      return totalDistance
    }

    return getDistance(_input)
  },
  part2(_input) {
    // Rearrange the letters of the program so it can move the absolute furthest possible

    // My thoughts:
    // R -> R is the furthest move. The best moves after would basically be in reverse.
    // Example: 
    // roygbv
    // ["r","v","b","g","y","o"]
    // oygbv roygbv
    // gro
    // r -> r -> roygbv
    // r -> g -> roygbvroygbv
    // g -> o
    // r -> r should always be priority

    const waypoint = "roygbv";

    /**
     * Sort the letters in a specified order using a map
     * Disclaimer: I did have to use google to understand how to sort using 
     * a specific sequence of characters. I tried :) I did everything else though. 
     */
    function reprogram(program: string = "") {
      const priority = ["r", ...waypoint.split("").slice(1).reverse()]
      const priorityMap = new Map(priority.map((char, index) => [char, index]));
      const colors = program.split("");
      return colors.sort((a,b) => {
        return priorityMap.get(a)! - priorityMap.get(b)!
      }).join("");
    }

    function getDistance(program: string = "") {
      const newProgram = reprogram(program);
      let path = waypoint.slice(1); // begin after the first r
      let totalDistance = 0;
      const colors = newProgram.split("");
      let nextColor = colors.splice(0,1)

      while (nextColor.length) {
        let startingDistance = totalDistance;
        while (true) {
          let colorFound = path.indexOf(nextColor[0], totalDistance);
          if (colorFound === -1) {
            path+=waypoint
          } else {
            totalDistance+=(colorFound + 1) - startingDistance
            break;
          }
        }
        nextColor = colors.splice(0,1);
      }
      return totalDistance
    }

    return getDistance(_input)
  },
}

export default puzzle
