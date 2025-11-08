import { bus } from "../engine/bus.js";

export function centervalue(x, width) {
    return parseInt(x + width / 2)
}

export function hasInheritedMethod(obj, methodName) {
    return methodName in obj && typeof obj[methodName] === 'function';
} 

export function fixed_6_digit(number) {
    const numberStr = number.toString();
    return numberStr.padStart(6, '0');
}

export function fixed_digit(number, digits) {
    const numberStr = number.toString();
    return numberStr.padStart(digits, '0');
}

export function preventZero(number) {
    if (number === 0) {
        return 0.1;
    } else if (Object.is(number, -0)) {
        return -0.1;
    }
    return number;
}

export function randhex() {
    // Generate a random integer between 0 and 255 for each color component
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    // Convert each component to a two-digit hexadecimal string
    const rHex = r.toString(16).padStart(2, '0');
    const gHex = g.toString(16).padStart(2, '0');
    const bHex = b.toString(16).padStart(2, '0');

    // Combine the components into a single hex color code
    return `#${rHex}${gHex}${bHex}`;
}

// NOT logic version of absolute number
export function nabs(num) {
    return num > 0 ? -num : num;
}

// make a number negative, if the number is 0, return 0
export function revsn(num) {
    return num === 0 ? 0 : -num;
}

// like a diode, only letting a number go on one direction and preventing 
//  it from going above or below zero depending on the direction
// (direction = true) = can't go negative, (direction = false) = can't go positive
export function halfcut(num, direction) {
    if (direction) {
        return (num > 0) ? num : 0;
    } else {
        return (num < 0) ? num : 0;
    }
}

// old collision detection now we use REAL function like range_collision
export function isColliding(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y;
}



// highly costumizable collision function that can have different collision type depending on the input
export function range_collision(x, y, width, height, rect2, precision = false) {
    switch (precision) {
        case false:
            return x < rect2.x + rect2.width &&
                x + width > rect2.x &&
                y < rect2.y + rect2.height &&
                y + height > rect2.y;
        case "x":
            return x <= rect2.x + rect2.width &&
                x + width >= rect2.x &&
                y < rect2.y + rect2.height &&
                y + height > rect2.y;
        case "y":
            return x < rect2.x + rect2.width &&
                x + width > rect2.x &&
                y <= rect2.y + rect2.height &&
                y + height >= rect2.y;
        // snapfloor check floors from all the way to the bottom, so they can "snap" the player up when they're inside the block
        case "snapfloor":
            return x < rect2.x + rect2.width &&
                x + width > rect2.x &&
                y <= rect2.y + rect2.height &&
                y + height > rect2.y;
        case "floor":
            return x < rect2.x + rect2.width &&
                x + width > rect2.x &&
                y <= rect2.y + rect2.height / 4 &&
                y + height > rect2.y;
        case "ceil":
            return x < rect2.x + rect2.width &&
                x + width > rect2.x &&
                y < rect2.y + rect2.height &&
                y + height >= rect2.y;
        default:
            return x <= rect2.x + rect2.width &&
                x + width >= rect2.x &&
                y <= rect2.y + rect2.height &&
                y + height >= rect2.y;
    }
}

// check if value of x and y touches the x and y of an object, it's just collision detection but without the first object
export function place_meeting(x, y, obj) {
    return x >= obj.x && x <= obj.x + obj.width &&
        y >= obj.y && y <= obj.y + obj.height;
}

// cycle through array of images, animate them and using counter to keep track of which is which
export function animation_sequence(images, counter, speed, sequencePaused) {
    if (typeof sequencePaused === 'undefined') {
        throw new Error("undefined at " + images[0]);
    }
    if (sequencePaused) return images[0];
    const frameindex =  Math.floor((counter / speed) % images.length);
    return images[frameindex];
}

// draw grid in canvas for easy measuring
export function drawGrid(ctx, width, height, cellSize) {
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += cellSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }

    for (let y = 0; y <= height; y += cellSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

}

// the unit that will be used for tiles, currently 16 and will probably always be
const amplification = 16;

// multiply by 16 so that position can be counted using grid tiles instead of pixels
export function amp(value) {
    return value * amplification;
}

// divide value by the amplified grid value
export function ampdiv(value, amp = 16) {
    return parseInt(value / amp);
}

// reverse height to make placing easier, would not use later
export function xPosR(x, height) {
    return x - height;
}

// truncate float num to specified point
export function cutprecision(num, fixed) {
    return parseFloat(num.toFixed(fixed));
}

// random integer from min to max
export function randint(min, max) {
    if (typeof min !== 'number' || typeof max !== 'number') {
        throw new TypeError('Both min and max must be numbers.');
    }
    if (min > max) {
        throw new RangeError('min must be less than or equal to max.');
    }

    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// obsolete, find obj from array
export function findObjXandY(objectArray, x, y) {
    return objectArray.find(obj => obj.x === x && obj.y === y);
}

// cut array and return a slice of it that's specified
export function failsafeSLICE(array, a, b) {
    a = parseInt(a);
    b = parseInt(b);
    if (a < 0) {
        a = 0;
    } else if (b >= array.length) {
        b = array.length - 1;
    } else if (a > b) {
        throw new Error("Invalid range");
    }
    return array.slice(a, b + 1);
}

export function unblurprint(ctx, string, x, y, spacing = 8) {
    for (let t = 0; t < string.length; t++) {
        ctx.fillText(string[t], x + (t * spacing), y);
    }
}

export function addEffect(theAnimatedObject) {
    bus.orderedRender.insert(theAnimatedObject);
    bus.updateObjects.insert(theAnimatedObject);

    return theAnimatedObject;
}

export function addEntity(leObject) {
    bus.entity.push(leObject);
    bus.orderedRender.insert(leObject);
    bus.updateObjects.insert(leObject);

    return leObject;
}

export function playSound(url, volume = 1.0, callback) {
    const audio = new Audio(url);
    audio.volume = volume; // Set the volume (0.0 to 1.0)
    audio.play().catch(error => console.error("Error playing sound:", error));

    audio.addEventListener('ended', () => {
        if (typeof callback === 'function') {
            callback();
        }
    });
}

export function initsound() {
    const path = "../sound/";
    const files = ["breakblock.ogg", "bump.ogg", "coin.ogg", "jump_super.ogg", 
                    "kick.ogg", "mariodie.ogg", "pause.ogg", "pipe.ogg", "powerup_appears.ogg", 
                    "powerup.ogg", "stomp.ogg",  "warning.ogg", "flagpole.ogg", "stage_clear.ogg",
                    "score.ogg", "gameover.ogg",
                ];
    files.forEach(filename => {
        playSound(path + filename, 0.01);
    });
}

// export function insertTo2Darray(array2D, insertedObj, index, array2Dlength) {
//     if (index > array2Dlength - 1) {
//         index = array2Dlength - 1;
//     } else if (index < 0) {
//         index = 0;
//     }
//     array2D[index].push(insertedObj);
// }