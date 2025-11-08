"use strict";

import { Game } from "./engine/game.js";
import { bus } from "./engine/bus.js";
import { programClassList } from "../engine/programclasslist.js";
bus.classlist = programClassList;
import { saveJSONSync, loadroom } from "./engine/jsoncompile.js";
import { transport } from "./room/1-1_construct.js";
import { StateChangeClass } from "./engine/statechange.js"

import * as exports_function from './script/functions.js';
Object.entries(exports_function).forEach(([name, exported]) => window[name] = exported);

const canvas = document.getElementById('myCanvas');
bus.screenWidth = 256;
bus.screenHeight = 240;

// loadroom("./room/1-1.json");
// transport();
// saveJSONSync(bus, "1-1.json");

bus.game = new Game(canvas);
bus.game.init();

const myFont = new FontFace('Press-Start-2P', 'url(PressStart2P-Regular.ttf)');
myFont.load().then(function(font){
    document.fonts.add(font);
    console.log('Font loaded');
    bus.game.menuloop();
});	






//decode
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

// bus.updateObjects.updatelist.forEach((obj) => {
//     if (obj.identifier == "Mario") console.log(obj);
// });






// ctx.fillStyle = "#ff000050";
// ctx.fillRect(
//     moving.x + halfcut(moving.dx * 3, false) - player.dx, 
//     moving.y,
//     moving.width + halfcut(moving.dx  * 3, true) - halfcut(moving.dx * 3 + player.dx, false), 
//     moving.height);
    //ctx.fillRect(moving.x + moving.dx * 2, moving.y, moving.width, moving.height);
// ctx.fillRect(
//     moving.x + (moving.width - (moving.width + Math.abs(moving.dx)) - player.dx), 
//     moving.y, 
//     moving.width + Math.abs(moving.dx * 2) - player.dx, 
//     moving.height);


// following.width = player.width / 4;
// following.x = player.x + (player.width - following.width) / 2;
// following.y = player.y;
// following.draw(ctx);


// ctx.fillStyle = "#ff000050";
// ctx.fillRect(player.x, player.y + player.height, player.width, halfcut(player.dy, true));
// ctx.strokeText(text, x, y); // Optionally, draw the text outline

// console.log(globalCounter);
// ctx.drawImage(mario, player.x, player.y, 16, 16);