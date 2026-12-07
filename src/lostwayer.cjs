const { time } = require('node:console');
const fs = require('node:fs/promises');
const robot = require('robotjs');

const VISION_LOOP_DELAY = 1500;

class LostWayer {
    // deps from main.js
    #window = null;
    #baseApp = null;
    #baseAppLog = null;
    #baseAppSettings = null;
    #baseAppConfigPath = null;

    #screen = null;
    #screenTimestamp = 0;
    #screenBitmap = [];
    #screenSize = null;
    #status = false;

    constructor(deps) {
        if (!deps) {
            throw new Error("Failed to establish dependencies from base app.");
            console.error(deps);
        }
        this.#baseAppLog = deps.log;
        this.#baseApp = deps.app;
        this.#window = deps.window;
        this.#baseAppSettings = deps.appSettings;
        this.#baseAppConfigPath = deps.appConfigPath
    }

    get status() {
        return this.#status;
    }

    // to do: make sure this captures only the game content we care about
    // will only take screenshot if we haven't already in the last VISION_LOOP_DELAY milliseconds
    gameScreen(save = false) {
        const now = Date.now();
        if (now - this.#screenTimestamp > VISION_LOOP_DELAY) {
            this.#screen = robot.screen.capture();
            this.#screenBitmap = this.#screen.image;
            this.#screenTimestamp = now;
            console.log(`[LostWay] Screenie taken. [${now}]`);
        } else {
            console.log(`[LostWay error] oops.`);
        }

        if (save) {
            // fs.writeFile()
        }
    }

    checkHooks() {
        if (this.#baseAppLog) {
            this.#baseAppLog.info("AAAGDGDFGDFGDFGD");
        } else {
            console.log("FFDGDFGDF fuck fuck");
        }

        if (this.#baseApp) {
            console.log(`[LostWay] Aware of base app,`);
            console.log(this.#baseApp);
        }

        if (this.#baseAppSettings) {
            console.log(`[LostWay] Aware of base app settings,`);
            console.log(this.#baseAppSettings);
        }

        if (this.#baseAppConfigPath) {
            console.log(`[LostWay] Aware of base app settings path,`);
            console.log(this.#baseAppConfigPath);
        }
    }

    ingestScreenie(imgBuf, timestamp, filename) {
        this.lastScreenie = Array.from(imgBuf);
        console.log(`[LostWay] Ingested last adventurer screenie at ${timestamp} in place ${filename}`);
    }

    start() {
        this.#screenSize = robot.getScreenSize();
        console.log(`[LostWay] Taking initial screenie to establish vision.`);
        this.gameScreen();

        //console.log(this.#screenBitmap);

        if (this.#baseAppConfigPath) {
            console.log(`[LostWay] Base application settings are in: ${this.#baseAppConfigPath}.`)
        } else {
            console.log(`[LostWay error] Unaware of base app settings path.`);
        }

        this.checkHooks();
        this.#status = true;
    }
}

module.exports = LostWayer;