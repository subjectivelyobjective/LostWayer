const { time } = require('node:console');
const fs = require('node:fs/promises');
const robot = require('robotjs');

const VISION_LOOP_DELAY = 1500;

class LostWayer {
    // deps from main.js
    #deps = {
        mainWindow: null,
        app: null,
        appLog: null,
        settings: null
    };
    #baseAppConfigPath = null;

    #screen = null;
    #screenTimestamp = 0;
    #screenPngBuf = null;
    #screenSize = null;
    #status = false;

    constructor() {
    }

    get status() {
        return this.#status;
    }

    takeScreenieOCR() {
        this.#deps.appLog?.info(`[LostWayer] Attempting to take screenshot for OCR.`);
        this.#screen = robot.screen.capture();
    }

    ingestClientUrlPngBase64(url, timestamp = 0) {
        try {
            fetch(url).then(response => {
                if (!response.ok) {
                    return response.arrayBuffer();
                } else {
                    throw new Error(response.status);
                }
            }).then(buf => {
                this.#screenPngBuf = new Uint8Array(buf);
                if (typeof timestamp === 'number' && timestamp > 0) {
                    const msg = `ingested screen image at ${timestamp}`;
                    console.log(msg);
                    this.#deps?.info(msg);
                    this.#screenTimestamp = timestamp;
                }
            });
        } catch (e) {
            console.error(e);
        }
    }

    // to do: make sure this captures only the game content we care about
    // will only take screenshot if we haven't already in the last VISION_LOOP_DELAY milliseconds
    #gameScreen(save = false) {
        const now = Date.now();
        if (now - this.#screenTimestamp > VISION_LOOP_DELAY) {
            this.#screen = robot.screen.capture();
            this.#screenPngBuf = this.#screen.image;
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

    }

    #ingestScreenie(imgBuf, timestamp, filename) {
        this.lastScreenie = Array.from(imgBuf);
        console.log(`[LostWayer] Ingested last adventurer screenie at ${timestamp} in place ${filename}`);
    }

    log(message) {
        if (this.#deps) {
            console.log(message);
            return;
        }
        this.#deps.appLog(message);
    }

    start(deps) {
        this.#deps = deps;
        this.#screenSize = robot.getScreenSize();
        console.log(`[LostWayer] Taking initial screenie to establish vision.`);
        this.takeScreenieOCR();
        //this.gameScreen();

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