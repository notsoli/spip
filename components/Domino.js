import context from "../utils/context.js";

function Domino(domino, i) {
    return {
        key: `${context.config.id}-${i}`,
        state: { dragging: false },
        render() {
            return {
                tag: "button",
                class:
                    "domino-container" +
                    (domino.pos !== null ? " placed" : "") +
                    (this.state.dragging ? " dragging" : ""),
                style: {
                    "--pos-x": domino.pos ? domino.pos.x + 2 : -1,
                    "--pos-y": domino.pos ? domino.pos.y + 2 : -1,
                    "--rotation": `${domino.rot}deg`,
                },
                children: {
                    tag: "div",
                    class:
                        "domino" +
                        (i === context.selectedDomino ? " selected" : ""),
                    draggable: true,
                    children: [
                        {
                            tag: "span",
                            class: "left",
                            children: domino.left,
                        },
                        {
                            tag: "div",
                            class: "divider",
                        },
                        {
                            tag: "span",
                            class: "right",
                            children: domino.right,
                        },
                    ],
                    on: {
                        dragstart(e) {
                            // center drag ghost on mouse cursor
                            const domino = context.dominoes[i];
                            const t = domino.pos
                                ? e.target.parentElement
                                : e.target;
                            if (domino.rot % 180 == 0) {
                                e.dataTransfer.setDragImage(
                                    t,
                                    t.offsetWidth / 2,
                                    t.offsetHeight / 2,
                                );
                            } else {
                                e.dataTransfer.setDragImage(
                                    t,
                                    t.offsetHeight / 2,
                                    t.offsetWidth / 2,
                                );
                            }

                            this.setState.dragging(true);

                            context.selectedDomino = i;
                            context.rerender();
                        },
                        dragend(e) {
                            this.setState.dragging(false);
                        },
                    },
                },
                on: {
                    // touchstart(e) {
                    //     e.preventDefault();
                    // },
                    // touchend(e) {
                    //     e.preventDefault();
                    // },
                    click(e) {
                        e.stopPropagation();
                        const domino = context.dominoes[i];
                        if (i === context.selectedDomino) {
                            domino.rot += 90;
                        } else {
                            if (context.selectedDomino !== null) {
                                checkValidPlacement(context.selectedDomino);
                                const oldDomino =
                                    context.dominoes[context.selectedDomino];
                                if (oldDomino.pos == null) oldDomino.rot = 0;
                            }

                            context.selectedDomino = i;
                        }
                        context.rerender();
                    },
                },
            };
        },
    };
}

function checkValidPlacement(dominoIdx) {
    const domino = context.dominoes[dominoIdx];
    if (domino.pos === null) return;

    const occupiedCells = findOccupiedCells(domino);

    for (let i = 0; i < context.dominoes.length; i++) {
        if (i === dominoIdx) continue;
        const otherDomino = context.dominoes[i];
        const otherOccupiedCells = findOccupiedCells(otherDomino);

        for (const cell of occupiedCells) {
            for (const otherCell of otherOccupiedCells) {
                if (cell.x === otherCell.x && cell.y === otherCell.y) {
                    domino.pos = null;
                    domino.rot = 0;
                    return;
                }
            }
        }
    }

    let leftInRegion = false,
        rightInRegion = false;
    for (const region of context.config.regions) {
        for (const index of region.indices) {
            const [y, x] = index;
            const posLeft = occupiedCells[0];
            const posRight = occupiedCells[1];
            if (posLeft.x === x && posLeft.y === y) {
                leftInRegion = true;
            }
            if (posRight.x === x && posRight.y === y) {
                rightInRegion = true;
            }
        }
    }

    if (!leftInRegion || !rightInRegion) {
        domino.pos = null;
        domino.rot = 0;
    }
}

function findOccupiedCells(domino) {
    const cells = [];
    if (domino.pos === null) return cells;
    cells.push(domino.pos);
    if (domino.rot % 360 === 0) {
        cells.push({ x: domino.pos.x + 1, y: domino.pos.y });
    } else if (domino.rot % 360 === 90) {
        cells.push({ x: domino.pos.x, y: domino.pos.y + 1 });
    } else if (domino.rot % 360 === 180) {
        cells.push({ x: domino.pos.x - 1, y: domino.pos.y });
    } else if (domino.rot % 360 === 270) {
        cells.push({ x: domino.pos.x, y: domino.pos.y - 1 });
    }
    return cells;
}

export default Domino;
export { checkValidPlacement };
