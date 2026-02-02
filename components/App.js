import Picker from "./Picker.js";
import Board from "./Board.js";
import Popup from "./Popup.js";
import context from "../utils/context.js";
import { checkValidPlacement } from "./Domino.js";
import { checkGameState } from "../utils/gameState.js";

const App = {
    render() {
        context.state = checkGameState();

        return {
            tag: "div",
            children: [Picker, Board(context.config), Popup],
            on: {
                mount() {
                    context.rerender = () => this.rerender();
                },
                click() {
                    if (context.selectedDomino !== null) {
                        checkValidPlacement(context.selectedDomino);
                        const domino = context.dominoes[context.selectedDomino];
                        if (domino.pos === null) domino.rot = 0;
                    }

                    context.selectedDomino = null;
                    context.rerender();
                },
                dragover(e) {
                    e.preventDefault();
                },
                drop() {
                    if (context.selectedDomino !== null) {
                        context.dominoes[context.selectedDomino].pos = null;
                        context.dominoes[context.selectedDomino].rot = 0;
                        context.selectedDomino = null;
                        context.rerender();
                    }
                },
            },
        };
    },
};

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (context.selectedDomino !== null)
            checkValidPlacement(context.selectedDomino);

        context.selectedDomino = null;
        context.rerender();
    } else if (e.key === "Delete" || e.key === "Backspace") {
        if (context.selectedDomino !== null) {
            const domino = context.dominoes[context.selectedDomino];
            domino.pos = null;
            domino.rot = 0;
            context.selectedDomino = null;
            context.rerender();
        }
    } else if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)
    ) {
        if (context.selectedDomino !== null) {
            e.preventDefault();
            const domino = context.dominoes[context.selectedDomino];
            if (domino.pos !== null) {
                const delta =
                    e.key === "ArrowUp"
                        ? [0, -1]
                        : e.key === "ArrowDown"
                          ? [0, 1]
                          : e.key === "ArrowLeft"
                            ? [-1, 0]
                            : [1, 0];
                domino.pos.x += delta[0];
                domino.pos.y += delta[1];
                context.rerender();
            }
        }
    }
});

export default App;
