import { Snake } from "../Components/snake";
import { Position2D } from "../types/position2D";
import { CellType } from "../types/cell-type";

import { Overlay } from "./overlay";
import { Renderer } from "./renderer";
import { Board } from "../Components/board";

const CELL_SIZE = 15;

export class Game {

    private readonly overlay: Overlay;
    private readonly renderer: Renderer;

    private snake: Snake;
    private board: Board;

    private speed: number = 5;
    private accumulator: number = 0;

    private score: number = 0;
    private isOver = false;

    public constructor(
        ctx: CanvasRenderingContext2D,
    ){
        this.renderer = new Renderer(ctx, CELL_SIZE)
        this.overlay = new Overlay(this.start, this.restart);

        this.snake = new Snake({
            x: Math.floor(ctx.canvas.width / CELL_SIZE)/2, 
            y: Math.floor(ctx.canvas.height / CELL_SIZE)/2
        });

        this.board = new Board(
            Math.floor(ctx.canvas.width / CELL_SIZE),
            Math.floor(ctx.canvas.height / CELL_SIZE)
        );
    }

    start = (): void => {

        this.overlay.hide();
        this.board.fields[this.snake.initPos.y][this.snake.initPos.x] = CellType.Snake;
        this.spawnFood();
        this.renderer.drawCells(this.board.fields);

        this.controls();

        const onFirstArrow = (event: KeyboardEvent) => {
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
                document.removeEventListener("keydown", onFirstArrow);
                this.loop();
            }
        };

        document.addEventListener("keydown", onFirstArrow);
    }

    restart = (): void => {
        this.isOver = false;
        this.score = 0;
        this.setScore();
        this.accumulator = 0;

        this.snake.reset();
        this.board.reset();
        this.start();
    }

    private setScore(){
        document.getElementById("score-value")!.textContent = String(this.score);
    }

    private loop(): void {
        
        let last = performance.now();

        const loop = (now: number) => {
            const delta = now - last;
            last = now;

            this.update(delta);
            this.renderer.drawCells(this.board.fields);

            if (this.isOver) {
                this.overlay.showGameOver();
                return;
            }

            requestAnimationFrame(loop);
        };

        requestAnimationFrame(loop);
    }

    private controls() {
        document.addEventListener("keydown", (event) => {
            switch (event.key) {
                case "ArrowDown":  this.snake.direction = { x: 0, y: 1 };  break;
                case "ArrowUp":    this.snake.direction = { x: 0, y: -1 }; break;
                case "ArrowLeft":  this.snake.direction = { x: -1, y: 0 }; break;
                case "ArrowRight": this.snake.direction = { x: 1, y: 0 };  break;
            }
        });
    }

    private update(deltaMs: number) {
        const stepMs = 1000 / this.speed;
        this.accumulator += Math.min(deltaMs, stepMs);

        if (this.accumulator >= stepMs) {
            this.accumulator -= stepMs;
            
            const { newHead, tail } = this.snake.move();

            if(this.outOfBounds(newHead)){
                this.isOver = true;
                return 
            }

            const biteBody = this.board.fields[newHead.y][newHead.x] == CellType.Snake

            if (biteBody) {
                this.isOver = true;
                return
            }

            const ateFood = this.board.fields[newHead.y]?.[newHead.x] === CellType.Food;
            
            if (!ateFood)this.board.fields[tail!.y][tail!.x] = CellType.Empty;
            else {     
                this.score++;
                this.setScore();
                this.snake.body.unshift({x:tail!.x, y:tail!.y})
                this.spawnFood();
            }

            this.board.fields[newHead.y][newHead.x] = CellType.Snake;
        }
    }

    private outOfBounds(newHeadPos: Position2D): boolean{
        if(
            newHeadPos.y < 0 ||
            newHeadPos.y >= this.board.fields.length ||
            newHeadPos.x < 0 ||
            newHeadPos.x >= this.board.fields[0].length
        ){
           return true;
        }

        return false;
    }

    private spawnFood(){

        const empty = this.board.fields.flatMap((value, row) => { 
            const empty = value.flatMap((x, col) => {
                if (x === CellType.Empty) return [{row, col}];
                return [];
            })

            return empty
        })

        let cell = empty[Math.floor(Math.random() * empty.length)];

        this.board.fields[cell.row][cell.col] = CellType.Food;
    }
}