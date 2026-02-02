import Playfield from "./Playfield.js";
import Dominoes from "./Dominoes.js";
import context from "../utils/context.js";

function Board(config) {
    return {
        bwehkey: `${config?.id ?? "invalid"}`,
        render() {
            if (context.config === null) {
                return {
                    tag: "p",
                    id: "placeholder",
                    children: "Please select a valid date and difficulty",
                };
            }

            const playfieldSize = { width: 0, height: 0 };
            for (let i = 0; i < config.regions.length; i++) {
                const region = config.regions[i];

                for (const coordinate of region.indices) {
                    if (coordinate[1] + 1 > playfieldSize.width) {
                        playfieldSize.width = coordinate[1] + 1;
                    }
                    if (coordinate[0] + 1 > playfieldSize.height) {
                        playfieldSize.height = coordinate[0] + 1;
                    }
                }
            }

            return {
                tag: "main",
                style: {
                    "--playfield-width": playfieldSize.width + 2,
                    "--playfield-height": playfieldSize.height + 2,
                },
                children: [Playfield(config.regions), Dominoes],
            };
        },
    };
}

export default Board;
