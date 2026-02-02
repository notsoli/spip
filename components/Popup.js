import context from "../utils/context.js";
import { resetGame } from "../utils/gameState.js";

const Popup = {
    bewhkey: "popup",
    state() {
        return { visible: false };
    },
    render() {
        if (context.state.status !== "playing" && !context.popupTriggered) {
            context.popupTriggered = true;
            this.setState.visible(true);
        }

        const headingText =
            context.state.status === "completed"
                ? "Congratulations!"
                : "Keep trying...";

        const paragraphText =
            context.state.status === "completed"
                ? `You successfully completed this puzzle in ${calculateTimeElapsed()}.`
                : "One or more dominoes are in the wrong place.";

        const buttonText =
            context.state.status === "completed"
                ? "Admire puzzle"
                : "Keep trying";

        return {
            tag: "div",
            id: "popup-container",
            class: this.state.visible ? "visible" : "hidden",
            children: {
                tag: "div",
                id: "popup-content",
                children: [
                    {
                        tag: "h1",
                        children: headingText,
                    },
                    {
                        tag: "p",
                        children: paragraphText,
                    },
                    {
                        tag: "div",
                        children: [
                            {
                                tag: "button",
                                children: buttonText,
                                on: {
                                    click() {
                                        this.setState.visible(false);
                                    },
                                },
                            },
                            {
                                tag: "button",
                                children: "Reset puzzle",
                                on: {
                                    click() {
                                        resetGame();
                                        this.setState.visible(false);
                                        context.rerender();
                                    },
                                },
                            },
                        ],
                    },
                ],
            },
        };
    },
};

function calculateTimeElapsed() {
    const ms = Date.now() - context.startedAt.getTime();

    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const paddedSeconds = seconds.toString().padStart(2, "0");

    return `${minutes}m ${paddedSeconds}s`;
}

export default Popup;
