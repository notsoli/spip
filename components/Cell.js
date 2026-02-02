import context from "../utils/context.js";
import { checkValidPlacement } from "./Domino.js";

function Cell(cells, cell) {
    const regionId = cells.get(cell);
    const [x, y] = cell.split("-").map(Number);

    return {
        key: `${context.config.id}-${x}-${y}`,
        render() {
            const region = context.config.regions[regionId];

            const northCell = cells.get(`${x}-${y - 1}`);
            const southCell = cells.get(`${x}-${y + 1}`);
            const westCell = cells.get(`${x - 1}-${y}`);
            const eastCell = cells.get(`${x + 1}-${y}`);

            const regionEdge =
                region.type === "empty"
                    ? ""
                    : (northCell !== regionId ? "n " : "") +
                      (southCell !== regionId ? "s " : "") +
                      (westCell !== regionId ? "w " : "") +
                      (eastCell !== regionId ? "e " : "");

            const cellEdge =
                (northCell === undefined ? "n " : "") +
                (southCell === undefined ? "s " : "") +
                (westCell === undefined ? "w " : "") +
                (eastCell === undefined ? "e " : "");

            const hitboxes = [];

            if (context.selectedDomino !== null) {
                const domino = context.dominoes[context.selectedDomino];
                const rot = domino.rot % 360;

                if ((rot === 0 || rot === 180) && eastCell !== undefined) {
                    hitboxes.push({
                        tag: "div",
                        class: "hitbox-e",
                        key: "hitbox-e",
                        on: {
                            click(e) {
                                e.stopPropagation();
                                const domino =
                                    context.dominoes[context.selectedDomino];
                                switch (domino.rot % 360) {
                                    case 0:
                                        domino.pos = { x, y };
                                        context.rerender();
                                        break;
                                    case 180:
                                        domino.pos = { x: x + 1, y };
                                        context.rerender();
                                        break;
                                }
                            },
                            dragover(e) {
                                e.preventDefault();
                            },
                            drop(e) {
                                e.stopPropagation();
                                const domino =
                                    context.dominoes[context.selectedDomino];
                                switch (domino.rot % 360) {
                                    case 0:
                                        domino.pos = { x, y };
                                        context.rerender();
                                        break;
                                    case 180:
                                        domino.pos = { x: x + 1, y };
                                        context.rerender();
                                        break;
                                }
                            },
                        },
                    });
                }

                if ((rot === 90 || rot === 270) && southCell !== undefined) {
                    hitboxes.push({
                        tag: "div",
                        class: "hitbox-s",
                        key: "hitbox-s",
                        on: {
                            click(e) {
                                e.stopPropagation();
                                const domino =
                                    context.dominoes[context.selectedDomino];
                                switch (domino.rot % 360) {
                                    case 90:
                                        domino.pos = { x, y };
                                        break;
                                    case 270:
                                        domino.pos = { x, y: y + 1 };
                                        break;
                                }

                                checkValidPlacement(context.selectedDomino);
                                context.rerender();
                            },
                            dragover(e) {
                                e.preventDefault();
                            },
                            drop(e) {
                                e.stopPropagation();
                                const domino =
                                    context.dominoes[context.selectedDomino];
                                switch (domino.rot % 360) {
                                    case 90:
                                        domino.pos = { x, y };
                                        break;
                                    case 270:
                                        domino.pos = { x, y: y + 1 };
                                        break;
                                }

                                checkValidPlacement(context.selectedDomino);
                                context.rerender();
                            },
                        },
                    });
                }
            }

            return {
                tag: "div",
                class: "cell " + cellEdge,
                children: [
                    ...hitboxes,
                    {
                        tag: "div",
                        key: "cell-region",
                        class: "region " + regionEdge,
                    },
                ],
                style: {
                    "grid-area": `${y + 2} / ${x + 2} / ${y + 2} / ${x + 2}`,
                },
            };
        },
    };
}

export default Cell;
