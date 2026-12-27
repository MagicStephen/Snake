import { CellType } from "../types/cell-type";

export class Renderer {
  constructor(
    readonly ctx: CanvasRenderingContext2D,
    readonly cellSize: number,
  ) {}

  drawCells(board: CellType[][]) {
    for (let y = 0; y < board.length; y++) {
      for (let x = 0; x < board[y].length; x++) {
        if (board[y][x] == CellType.Snake) {
          this.ctx.fillStyle = "#4ADE80";
        } else if (board[y][x] == CellType.Food) {
          this.ctx.fillStyle = "red";
        } else {
          if ((y % 2 === 0 && x % 2 === 0) || (y % 2 !== 0 && x % 2 !== 0)) {
            this.ctx.fillStyle = "#C5E1A5";
          } else {
            this.ctx.fillStyle = "#B5D692";
          }
        }

        this.ctx.fillRect(
          x * this.cellSize,
          y * this.cellSize,
          this.cellSize,
          this.cellSize,
        );
      }
    }
  }
}