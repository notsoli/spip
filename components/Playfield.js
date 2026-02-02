import Region from "./Region.js";
import PlayedDominoes from "./PlayedDominoes.js";
import context from "../utils/context.js";

export default function Playfield(configRegions) {
    return {
        render() {
            const regions = [];
            const cells = new Map();

            for (let i = 0; i < configRegions.length; i++) {
                const region = configRegions[i];
                regions.push({
                    type: region.type,
                    target: region.target,
                });

                for (const coordinate of region.indices) {
                    cells.set(`${coordinate[1]}-${coordinate[0]}`, i);
                }
            }

            const regionElements = [];
            for (let i = 0; i < regions.length; i++) {
                regionElements.push(Region(regions, cells, i));
            }

            return {
                tag: "section",
                id: "playfield",
                children: [...regionElements, PlayedDominoes],
            };
        },
    };
}
