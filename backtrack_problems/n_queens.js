/*
N-Queens

Problem:
    Place n queens on an n×n board so that no two queens attack each other. Return all valid boards.

    What it tests

✔ constraint-based backtracking
✔ pruning (columns, diagonals)
✔ designing state-tracking sets

Hint:

    Use 3 sets to track unsafe positions:

    columns: colSet

diagonal 1: diag1 = row - col

diagonal 2: diag2 = row + col

Place queen row by row.

    If placing at (r, c) is safe → recurse to next row.

    Backtrack by removing queen + removing from sets.*/
