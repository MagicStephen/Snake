export class Overlay {
    private readonly root = document.getElementById("game-overlay") as HTMLDivElement;
    private readonly btnStart = document.getElementById("btn-start") as HTMLButtonElement;
    private readonly btnRestart = document.getElementById("btn-restart") as HTMLButtonElement;
    
    constructor(start: () => void, restart: () => void) {
        this.btnStart.addEventListener("click", start);
        this.btnRestart.addEventListener("click", restart);
    }

    hide() {
        this.root.hidden = true;
    }

    showGameOver() {
        this.btnStart.hidden = true;
        this.btnRestart.hidden = false;
        this.root.hidden = false;
    }
}