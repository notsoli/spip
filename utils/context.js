import configs from "../assets/configs.json" with { type: "json" };

const context = {
    config: null,
    dominoes: [],
    selectedDomino: null,
    rerender: null,
    state: { status: "playing" },
    popupTriggered: false,
    startedAt: new Date(),
};

export default context;
export { configs };
