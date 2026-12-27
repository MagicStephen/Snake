import { CellType } from "../types/cell-type"

export class Board{
    fields: CellType[][];

    constructor(readonly cols: number, readonly rows: number ){
        this.fields = this.initBoard();
    }

    private initBoard(): CellType[][] {
        return Array.from({ length: this.rows }, (_, row) => {
            return Array.from({length: this.cols}, (_, col) => {
                return CellType.Empty;
            })
        });
    }

    reset(){
        this.fields = this.initBoard();
    }
}