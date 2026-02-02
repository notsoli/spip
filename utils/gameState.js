import context from "./context.js";

export function resetGame() {
    context.selectedDomino = null;
    context.popupTriggered = false;
    context.startedAt = new Date();
    resetDominoes();
}

function resetDominoes() {
    const dominoes = [];
    if (!context.config) return;
    for (let i = 0; i < context.config.dominoes.length; i++) {
        const domino = context.config.dominoes[i];
        dominoes.push({
            left: domino[0],
            right: domino[1],
            pos: null,
            rot: 0,
        });
    }
    context.dominoes = dominoes;
}

export function checkGameState() {
    if (context.config === null) {
        return { status: "playing" };
    }

    for (const domino of context.dominoes) {
        if (domino.pos === null) {
            return { status: "playing" };
        }
    }

    const invalidRegions = [];

    // check if all regions satisfy their constraints
    for (let i = 0; i < context.config.regions.length; i++) {
        const region = context.config.regions[i];
        const values = [];

        for (const index of region.indices) {
            // find the domino occupying this cell
            let found = false;
            for (const domino of context.dominoes) {
                if (domino.pos) {
                    const occupied = [];
                    occupied.push([domino.pos.x, domino.pos.y]);
                    const rot = domino.rot % 360;

                    if (rot === 0) {
                        occupied.push([domino.pos.x + 1, domino.pos.y]);
                    } else if (rot === 90) {
                        occupied.push([domino.pos.x, domino.pos.y + 1]);
                    } else if (rot === 180) {
                        occupied.push([domino.pos.x - 1, domino.pos.y]);
                    } else if (rot === 270) {
                        occupied.push([domino.pos.x, domino.pos.y - 1]);
                    }

                    for (let i = 0; i < occupied.length; i++) {
                        if (
                            occupied[i][0] === index[1] &&
                            occupied[i][1] === index[0]
                        ) {
                            // determine which pip is in this cell
                            if (
                                occupied[i][0] === domino.pos.x &&
                                occupied[i][1] === domino.pos.y
                            ) {
                                values.push(domino.left);
                            } else {
                                values.push(domino.right);
                            }
                            found = true;
                            break;
                        }
                    }
                }
                if (found) {
                    break;
                }
            }
        }

        // evaluate region constraint
        if (region.type === "equals") {
            const first = values[0];
            for (const val of values) {
                if (val !== first) {
                    invalidRegions.push(i);
                    break;
                }
            }
        } else if (region.type === "unequal") {
            const seen = new Set();
            for (const val of values) {
                if (seen.has(val)) {
                    invalidRegions.push(i);
                    break;
                }
                seen.add(val);
            }
        } else if (region.type === "greater") {
            const sum = values.reduce((a, b) => a + b, 0);
            if (sum <= region.target) {
                invalidRegions.push(i);
            }
        } else if (region.type === "less") {
            const sum = values.reduce((a, b) => a + b, 0);
            if (sum >= region.target) {
                invalidRegions.push(i);
            }
        } else if (region.type === "sum") {
            const sum = values.reduce((a, b) => a + b, 0);
            if (sum !== region.target) {
                invalidRegions.push(i);
            }
        }
    }

    if (invalidRegions.length > 0) {
        return { status: "invalid", regions: invalidRegions };
    }

    return { status: "completed" };
}
