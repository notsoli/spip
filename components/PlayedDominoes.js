import context from "../utils/context.js";
import Domino from "./Domino.js";

const PlayedDominoes = {
    key: "played-dominoes",
    render() {
        const playedDominoes = [];
        for (let i = 0; i < context.dominoes.length; i++) {
            if (context.dominoes[i].pos !== null) {
                playedDominoes.push(Domino(context.dominoes[i], i));
            }
        }

        return {
            tag: "div",
            id: "played-dominoes",
            children: playedDominoes,
        };
    },
};

export default PlayedDominoes;
