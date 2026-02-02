function Badge(region, cellsInRegion) {
    return {
        render() {
            let badgeLocation = { x: -1, y: -1 };
            for (const cell of cellsInRegion) {
                const [x, y] = cell.split("-").map(Number);
                if (
                    y > badgeLocation.y ||
                    (y === badgeLocation.y && x > badgeLocation.x)
                ) {
                    badgeLocation = { x, y };
                }
            }

            let badgeText;
            switch (region.type) {
                case "equals":
                    badgeText = "=";
                    break;
                case "unequal":
                    badgeText = "≠";
                    break;
                case "greater":
                    badgeText = ">" + region.target;
                    break;
                case "less":
                    badgeText = "<" + region.target;
                    break;
                case "sum":
                    badgeText = region.target;
                    break;
                default:
                    badgeText = "";
            }

            return {
                tag: "div",
                class: "badge",
                style: {
                    "grid-area":
                        `${badgeLocation.y + 3} / ${badgeLocation.x + 3} / ` +
                        `${badgeLocation.y + 3} / ${badgeLocation.x + 3}`,
                },
                children: badgeText,
            };
        },
    };
}

export default Badge;
