const testInput = "roygbvroygbvroygbv";
const waypoints = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv";

const file = Bun.file("day02/input.txt");
const input = await file.text();
input.trim();

const inputArray = input.split("");
if (inputArray.at(-1) === "") inputArray.pop();
let distance = 0;

const order = new Map();
order.set("o", 1);
order.set("y", 2);
order.set("g", 3);
order.set("b", 4);
order.set("v", 5);
order.set("r", 6);
inputArray.sort((a, b) => {
  if (order.get(a) < order.get(b)) {
    return 1;
  }
  if (order.get(a) > order.get(b)) {
    return -1;
  }
  return 0;
});

inputArray.forEach((waypoint, index) => {
  if (distance == 0) {
    distance += waypoints.indexOf(waypoint, 1);
  } else {
    let start = waypoints.indexOf(inputArray[index - 1]!);
    let end = waypoints.indexOf(waypoint, start + 1);
    if (end != -1) distance += end - start;
  }
});

console.log(distance);
