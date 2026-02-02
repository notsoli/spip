import context from "../utils/context.js";
import Domino from "./Domino.js";

const Dominoes = {
    render() {
        return {
            tag: "section",
            id: "dominoes",
            children: context.dominoes.map(Domino),
            on: {
                click(e) {
                    if (context.selectedDomino !== null) {
                        context.dominoes[context.selectedDomino].pos = null;
                        context.rerender();
                    }
                },
            },
        };
    },
};

export default Dominoes;
