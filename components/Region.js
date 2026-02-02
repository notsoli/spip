import Cell from "./Cell.js";
import Badge from "./Badge.js";
import context from "../utils/context.js";

function Region(regions, cells, regionId) {
    return {
        key: `${context.config.id}-${regionId}`,
        render() {
            const region = regions[regionId];
            const cellsInRegion = [];
            for (const [key, value] of cells.entries()) {
                if (value === regionId) {
                    cellsInRegion.push(key);
                }
            }

            const cellElements = cellsInRegion.map((cellKey) =>
                Cell(cells, cellKey),
            );

            const isInvalid =
                context.state.status === "invalid" &&
                context.state.regions.includes(regionId);

            const children =
                region.type !== "empty"
                    ? [...cellElements, Badge(region, cellsInRegion)]
                    : cellElements;

            return {
                tag: "div",
                class:
                    "region-container" + (isInvalid ? " invalid-region" : ""),
                children,
            };
        },
    };
}

export default Region;
