import { Position2D } from "../types/position2D";

export class Snake {
    
    private _direction: Position2D = { x: 0, y: 0 };
    private lastDirection: Position2D = { x: 0, y: 0 }; 

    body: Position2D[] = [];

    constructor(readonly initPos: Position2D){
        this.body.push(initPos);    
    }

    set direction(value: Position2D) {
        const isOpposite = value.x === -this.lastDirection.x && value.y === -this.lastDirection.y && this.body.length != 1;

        if (!isOpposite) this._direction = value;
    }
    
    move(){
        this.lastDirection = this._direction;    

        const head = this.body.at(-1);
        const newHead: Position2D = {
            x: head!.x + this._direction.x,
            y: head!.y + this._direction.y,
        };

        this.body.push(newHead);

        const tail = this.body.shift();
        
        return { tail, newHead }
    }

    reset(): void {
        this._direction = {x:0,y:0};
        this.lastDirection = { x: 0, y: 0 };          

        this.body = [this.initPos];
    }
}