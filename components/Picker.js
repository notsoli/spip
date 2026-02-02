import context, { configs } from "../utils/context.js";
import { resetGame } from "../utils/gameState.js";

const Picker = {
    state() {
        return {
            date: new Date().toISOString().slice(0, 10),
            difficulty: "hard",
        };
    },
    render() {
        return {
            tag: "header",
            key: "header",
            children: [
                {
                    tag: "h1",
                    children: "spip",
                },
                {
                    tag: "form",
                    children: [
                        {
                            tag: "input",
                            type: "date",
                            value: this.state.date,
                            min: "2025-08-18",
                            max: "2026-01-03",
                            on: {
                                change(e) {
                                    this.state.date = e.target.value;
                                    changeConfig(
                                        e.target.value,
                                        this.state.difficulty,
                                    );
                                },
                            },
                        },
                        {
                            tag: "select",
                            on: {
                                change(e) {
                                    this.state.difficulty = e.target.value;
                                    changeConfig(
                                        this.state.date,
                                        e.target.value,
                                    );
                                },
                            },
                            children: [
                                {
                                    tag: "option",
                                    value: "easy",
                                    children: "Easy",
                                },
                                {
                                    tag: "option",
                                    value: "medium",
                                    children: "Medium",
                                },
                                {
                                    tag: "option",
                                    value: "hard",
                                    children: "Hard",
                                    selected: true,
                                },
                            ],
                        },
                    ],
                },
            ],
            on: {
                mount() {
                    changeConfig(this.state.date, this.state.difficulty);
                },
            },
        };
    },
};

function changeConfig(date, difficulty) {
    const config = configs[date]?.[difficulty] ?? null;
    console.log(config);
    context.config = config;

    resetGame();
    if (context.rerender) context.rerender();
}

export default Picker;
