const test1 = `#######
#######
#######
#######
#######
#######
#######`;

const file = Bun.file("day03/input.txt");
const input = await file.text();

const lines = input.split(/\r?\n/).map((line) => line.trim());
if (lines.at(-1) === "") lines.pop();
const grid = lines.map((line) => [...line]);

let squares = 0;
for (let row = 0; row < grid.length; row++) {
  for (let col = 0; col < grid[0]!.length; col++) {
    for (let size = 1; size < grid[0]!.length - col; size++) {
      for (let rot = 0; rot < size; rot++) {
        if (
          grid[row + rot]?.[col] === "#" &&
          grid[row + size]?.[col + rot] === "#" &&
          grid[row]?.[col + size - rot] === "#" &&
          grid[row + size - rot]?.[col + size] === "#"
        ) {
          squares++;
        }
      }
    }
  }
}

console.log(squares);
