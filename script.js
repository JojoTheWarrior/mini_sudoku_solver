const grid = Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => 0));
const units = [];

const get_data = () => {
    for (let r = 0; r < 6; r++){
        for (let c = 0; c < 6; c++){
            grid[r][c] = document.querySelector(`[data-cell-idx="${r*6 + c}"`).querySelector('.sudoku-cell-content').innerText
            if (grid[r][c] == '') grid[r][c] = 0
            else grid[r][c] = parseInt(grid[r][c])
        }
    }
}

const form_units = () => {
    // rows
    for (let r = 0; r < 6; r++){
        const thisRow = []
        for (let c = 0; c < 6; c++) thisRow.push(6*r + c);
        units.push(thisRow);
    }
    // columns
    for (let c = 0; c < 6; c++){
        const thisCol = []
        for (let r = 0; r < 6; r++) thisCol.push(6*r + c);
        units.push(thisCol);
    }
    // blocks
    const block_starts = [0, 3, 12, 15, 24, 27]
    for (const i of block_starts){
        const thisBlock = []
        for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) thisBlock.push(i+c+6*r);
        units.push(thisBlock);
    }
}

const get_coords = (x) => {
    return [Math.floor(x / 6), x%6];
}

const is_seen = (r, c, num) => {
    const id = 6*r + c;
    for (const unit of units){
        let inUnit = false
        for (const x of unit) if (x == id) inUnit = true
        if (!inUnit) continue;
        // else check if num is in this unit
        for (x of unit){
            const [rr, cc] = get_coords(x);
            if (grid[rr][cc] == num) return true;
        }
    }
    return false;
}

const is_done = () => {
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if (grid[r][c] == 0) return false;
    return true;
}

const solve_sudoku_step = () => {

    for (const unit of units){
        // precompute what's available
        const works = Array.from({ length: 7 }, () => Array.from({ length: 6 }, () => false)); // works[num][ind]
        for (let num = 1; num <= 6; num++){
            for (const [ind, x] of unit.entries()){
                console.log(ind, num, x)
                const [r, c] = get_coords(x)
                works[num][ind] = !is_seen(r, c, num) && grid[r][c] == 0;
            }
        }
        // any numbers that only go into one cell
        for (let num = 1; num <= 6; num++){
            let avail = 0
            let ok = -1
            for (let ind = 0; ind < 6; ind++) if (works[num][ind]){ avail++; ok = ind; }
            if (avail == 1){
                const [r, c] = get_coords(unit[ok])
                grid[r][c] = num;
            }
        }
        // any cells that can only have one number
        for (let ind = 0; ind < 6; ind++){
            let avail = 0
            let ok = -1
            for (let num = 1; num <= 6; num++) if (works[num][ind]){ avail++; ok = num; }
            if (avail == 1){
                const [r, c] = get_coords(unit[ind])
                grid[r][c] = ok
            }
        }
    }
}

const solve_sudoku = () => {
    while (!is_done()) solve_sudoku_step()
}

form_units()
get_data()
solve_sudoku()

console.log(grid)