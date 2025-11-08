// import { Player } from "./object/player.js";
// import { Camera } from "./object/camera.js";
// import { GameObject } from "./object/gameobject.js";
// import { Wall } from "./object/interactibleobject.js";
import { Tile } from "./object/tile.js";

// import { bus } from "./engine/bus.js";

import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

const buttonium = document.querySelector(".execution");
buttonium.addEventListener("click", (e) => {
    executeCode();
});

function executeCode() {
    const input = document.getElementById('js-input').value;
    const resultContainer = document.getElementById('result');
    try {
        const result = eval(input);
        resultContainer.textContent = `Result: ${result}`;
    } catch (error) {
        resultContainer.textContent = `Error: ${error}`;
    }
}

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const mapWidth = 1024;
const mapHeight = canvas.height;

const selectTile = document.querySelector("#tileset");
let currentTile = "brick.png";
const eraser = document.querySelector("#eraser");
let eraseMode = eraser.checked;

const selectradio = document.querySelectorAll('input[name="selectplacement"]');
let drawmode = "tile";

selectradio.forEach(radio => {
    radio.addEventListener('change', (event) => {
        drawmode = event.target.value;
        console.log(drawmode);
    });
});

const displaycoor = document.querySelector(".coordinate");

eraser.addEventListener("change", (e) => {
    eraseMode = eraser.checked;
});

selectTile.addEventListener('change', function(event) {
    currentTile = event.target.value;
});

const keyState = {};
let offset = 0;

let x = 0;
let y = 0;
let isDrawing = false;
const drawlist = [];
for (let i = 0; i < mapWidth / 16; i++) {
    drawlist.push([]);
}
const rect = canvas.getBoundingClientRect();
// const tiledata = [];

function drawTiles(x, y) {
    // console.log(x, y);
    drawlist[Math.round(x / 16)].push(new Tile(x, y, `/sprite/${currentTile}`));
}

function eraseTiles(x, y) {
    // let foundObj = findObjXandY(drawlist, x, y);
    // if(foundObj) {
    //     let objIndex = drawlist.indexOf(foundObj);
    //     drawlist.splice(objIndex, 1);
    // }
    for (let i = 0; i < drawlist[Math.round(x / 16)].length; i++) {
        let row = drawlist[Math.round(x / 16)][i];
        if (row.y == y) {
            drawlist[Math.round(x / 16)].splice(i, 1);
        }
        
    }

    
    // ctx.save();
    // ctx.drawImage(brick, x, y, 16, 16);
    // daaaaaaaaarawlist.push(new Tile(x, y, `/sprite/${currentTile}`));
}

const leftb = document.querySelector(".left");
const rightb = document.querySelector(".right");

leftb.addEventListener("mousedown", () => {
    if (offset < 16 ) {
        offset = 0;
    } else {
        offset -= 16;
    }
});
rightb.addEventListener("mousedown", () => {
    if (offset + canvas.width > mapWidth ) {
        offset += 0;
    } else {
        offset += 16;
    }
});


window.addEventListener('keydown', (e) => {
    if (e.key === ']') {
        if (offset + canvas.width > mapWidth ) {
            offset += 0;
        } else {
            offset += 16;
        }
    } else if (e.key === '[') {
        if (offset < 16 ) {
            offset = 0;
        } else {
            offset -= 16;
        }
    }
    if (e.key === "e") {
        eraser.checked = !eraser.checked;
        eraseMode = eraser.checked;
    }
    keyState[e.key] = true;
});

window.addEventListener('keyup', (e) => {
    keyState[e.key] = false;
});

// const brick = new Image();
// brick.src = "/sprite/cobble.png"

canvas.addEventListener('mousedown', function(e) {
    x = (e.clientX / 2) - rect.left;
    y = (e.clientY / 2) - rect.top;
    x = parseInt(x);
    y = parseInt(y);
    x = Math.floor(x / 16) * 16;
    y = Math.floor(y / 16) * 16;
    x += offset;
    isDrawing = true;
    if (!eraseMode) {
        drawTiles(x, y);
    } else {
        eraseTiles(x, y);
    }
});
canvas.addEventListener('mouseup', function() {
    isDrawing = false;
});


window.addEventListener('mouseup', (e) => {
    isDrawing = false;
});

// Optional: Draw a circle at the click position for visual feedback
canvas.addEventListener('mousemove', function(e) {
    x = (e.clientX / 2) - rect.left;
    y = (e.clientY / 2) - rect.top;
    x = parseInt(x);
    y = parseInt(y);
    x = Math.floor(x / 16) * 16;
    y = Math.floor(y / 16) * 16;
    x += offset;
    
    displaycoor.textContent = `${x / 16}, ${y / 16}`;

    if(isDrawing) {
        if (!eraseMode) {
            drawTiles(x, y);
        } else {
            eraseTiles(x, y);
        }
    }
});

let fps = 30;
let lastFrameTime = 0;


function gameLoop(timestamp) {
    const fpsInterval = 1000 / fps;
    const elapsed = timestamp - lastFrameTime;

    if (elapsed >= fpsInterval) {
        lastFrameTime = timestamp - (elapsed % fpsInterval);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // camera.follow(player);
        ctx.save();
        ctx.translate(-offset, 0);
        // objects draw here ---------------------------------
        // backround sky
        ctx.fillStyle = "#5C94FC";
        ctx.fillRect(0, 0, mapWidth + 16, mapHeight);

        drawlist.forEach(eachcolumn => {
            eachcolumn.forEach((tile) => tile.draw(ctx));
        });
        drawGrid(ctx, mapWidth + 16, mapHeight, 16);

        // ----------------------------------------------------

        ctx.restore();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();
