import { writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const NYT_PIPS_URL = "https://www.nytimes.com/svc/pips/v1";
const OUTPUT_PATH = "./assets/configs.json";

const startDate = "2025-08-18";

function toYMD(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function parseYMD(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    return new Date(y, m - 1, d);
}

function isValidYMD(ymd) {
    // Basic format check and validity
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return false;
    const dt = parseYMD(ymd);
    return toYMD(dt) === ymd; // ensures no overflow (e.g., 2024-02-30)
}

async function delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
}

async function fetchPipsForDate(ymd) {
    const url = `${NYT_PIPS_URL}/${ymd}.json`;
    const resp = await fetch(url, {
        method: "GET",
        headers: {
            Accept: "application/json",
            // Some endpoints require UA; NYT generally not necessary here.
            "User-Agent": "nyt-pips-fetch-script/1.0",
        },
    });

    if (!resp.ok) {
        return { __error: `HTTP ${resp.status} ${resp.statusText}` };
    }

    const text = await resp.text();
    try {
        return JSON.parse(text);
    } catch {
        return { __raw: text };
    }
}

async function main() {
    if (!isValidYMD(startDate)) {
        throw new Error(
            `Invalid startDate format. Expected YYYY-MM-DD, got: ${startDate}`,
        );
    }

    const start = parseYMD(startDate);
    const today = new Date();

    const todayYMD = toYMD(today);
    const end = parseYMD(todayYMD);

    const result = {};
    let current = new Date(start);

    let daysCount = 0;

    while (current <= end) {
        const ymd = toYMD(current);

        try {
            const data = await fetchPipsForDate(ymd);
            result[ymd] = data;
        } catch (e) {
            // Capture error into the result for transparency
            result[ymd] = { __error: String(e) };
        }

        daysCount += 1;
        console.log("Retrieved puzzles for " + toYMD(current));
        current.setDate(current.getDate() + 1);
    }

    const dir = dirname(OUTPUT_PATH);
    try {
        await mkdir(dir, { recursive: true });
    } catch {}

    const json = JSON.stringify(result, null, 0);
    await writeFile(OUTPUT_PATH, json, "utf8");

    console.log(`Wrote ${daysCount} day(s) of data to ${OUTPUT_PATH}`);
}

main().catch((err) => {
    console.error("Failed:", err);
    process.exit(1);
});
