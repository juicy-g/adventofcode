const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
const file = Bun.file("input.txt");
const input = await file.text();

const inputArray = input.split(/\n/);
if (inputArray.at(-1) === "") inputArray.pop();
let ids = new Map();

inputArray.forEach((id) => {
  ids.set(id, (ids.get(id) || 0) + 1);
});

// part 1
const mostCommon = [...ids.entries()].sort((a, b) => b[1] - a[1]);
const mostCommonAnswer =
  parseInt(mostCommon[0]![0]) *
  parseInt(mostCommon[1]![0]) *
  parseInt(mostCommon[2]![0]);

console.log(mostCommonAnswer);

// part 2
const leastCommon = [...ids.entries()].sort((a, b) => a[1] - b[1]);
console.log(leastCommon);
const leastCommonAnswer =
  parseInt(leastCommon[0]![0]) *
  parseInt(leastCommon[1]![0]) *
  parseInt(leastCommon[2]![0]);

console.log(leastCommonAnswer);
