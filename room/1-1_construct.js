import { Mario } from "../object/player.js";
import { Goomba } from "../object/enemy/goomba.js";
import { Koopa } from "../object/enemy/koopa.js";
import { Mushroom } from "../object/item/mushroom.js";
import { Camera } from "../object/camera.js";
import { QuestionBlock, Brick } from "../object/interactibleobject.js";
import { Flagpole } from "../object/flagpole.js";
import { TileObject } from "../object/tileobject.js";
import { SpriteObject } from "../object/spriteobject.js";
import { Wall } from "../object/wall.js";
import { bus } from "../engine/bus.js";
import { CompiledWall } from "../engine/compiledwall.js";

import * as exports_function from '../script/functions.js';
Object.entries(exports_function).forEach(([name, exported]) => window[name] = exported);

export function transport() {
    // MAP
    const mapWidth = 3584;
    const mapHeight = 240;
    
    bus.mapWidth = mapWidth;
    bus.mapHeight = mapHeight;

    bus.screenWidth = 256;
    bus.screenHeight = 240;
    
    const player = new Mario(amp(9), xPosR(mapHeight, amp(3)), 16, 16, '#0095DD', 11);
    // const player = new Mario(amp(196), xPosR(mapHeight, amp(11)), 16, 16, '#0095DD', 11);
    const camera = new Camera(player.x - 120, player.y, bus.screenWidth, bus.screenHeight, mapWidth, mapHeight);


    const flagpoleVAR = {
        x: amp(199),
        y: xPosR(mapHeight, amp(13)),
    }
    const winObjects = {
        "flagpole": new Flagpole(flagpoleVAR.x, flagpoleVAR.y, 9),
        "footing": new TileObject(flagpoleVAR.x, flagpoleVAR.y + amp(10), amp(1), amp(1), '#C84C0C', 2, "../sprite/smoothblock.png"),
        "castle_1": new SpriteObject(flagpoleVAR.x + amp(4), flagpoleVAR.y + amp(6), 
                                        "../sprite/castle_firsthalf.png", 48, 80, 1),

        "castle_2": new SpriteObject(flagpoleVAR.x + amp(4) + 48, flagpoleVAR.y + amp(6), 
                                        "../sprite/castle_secondhalf.png", 32, 80, 12),
    };
    
    const entity = [
        // new Mushroom(amp(21), xPosR(mapHeight, amp(7)), 16, 16, 0, 11),
        // new Mushroom(amp(20), xPosR(mapHeight, amp(3)), 16, 16, -1, 11),

        new Goomba(amp(25), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        
        new Goomba(amp(52), xPosR(mapHeight, amp(3)), 16, 16, 1, 10),
        new Goomba(amp(54), xPosR(mapHeight, amp(3)), 16, 16, 1, 10),
        new Goomba(amp(81), xPosR(mapHeight, amp(11)), 16, 16, -1, 10),
        new Goomba(amp(83), xPosR(mapHeight, amp(11)), 16, 16, -1, 10),
        new Goomba(amp(97), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(99), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Koopa(amp(107), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(114), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(116), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(124), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(126), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(128), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(130), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(175), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        new Goomba(amp(176), xPosR(mapHeight, amp(3)), 16, 16, -1, 10),
        winObjects["flagpole"],
    ];
    
    function stairs_generator(x, y, height, direction = true, lastpillar = false) {
        const stairs = [];
        if (direction) {
            for (let i = 0; i < height; i++) {
                stairs.push(new TileObject(amp(x + i), xPosR(mapHeight, amp(y + i)), amp(height - i), amp(1), '#C84C0C', 2, "../sprite/smoothblock.png", true));
            }
            if (lastpillar) {
                stairs.push(new TileObject(amp(x + height), xPosR(mapHeight, amp(y + height - 1)), amp(1), amp(height), '#C84C0C', 2, "../sprite/smoothblock.png", true));
            }
        } else {
            for (let i = 0; i < height; i++) {
                stairs.push(new TileObject(amp(x), xPosR(mapHeight, amp(y + i)), amp(height - i), amp(1), '#C84C0C', 2, "../sprite/smoothblock.png", true));
            }
            if (lastpillar) {
                stairs.forEach(obj => new TileObject(obj.x + 1, obj.y, obj.width, obj.height, obj.color, obj.src, obj.tiling));
                stairs.push(new TileObject(amp(x), xPosR(mapHeight, amp(y + height - 1)), amp(1), amp(height), '#C84C0C', 2, "../sprite/smoothblock.png", true));
            }
        }
        return stairs;
    }
     
    
    const stairs = [
        ...stairs_generator(134, 3, 4),
        ...stairs_generator(140, 3, 4, false),
        ...stairs_generator(148, 3, 4, true, true),
        ...stairs_generator(155, 3, 4, false),
        ...stairs_generator(181, 3, 8, true, true)
    ];
    
    const bricks = [
        new Brick(amp(20), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(22), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(24), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        
        new Brick(amp(77), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(79), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
    
        new Brick(amp(80), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(81), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(82), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(83), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(84), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(85), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(86), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(87), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
    
        new Brick(amp(91), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(92), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(93), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(94), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        
        new Brick(amp(100), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(101), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(118), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        
        new Brick(amp(121), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(122), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(123), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        
        new Brick(amp(128), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(131), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(129), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(130), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        
        new Brick(amp(168), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(169), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new Brick(amp(171), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
    ]
    
    const questionBlocks = [
        new QuestionBlock(amp(16), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(21), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true, 1, "mushroom"),
        new QuestionBlock(amp(22), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(23), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(78), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(94), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
    
        new QuestionBlock(amp(106), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(109), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(109), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(112), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true), 
        new QuestionBlock(amp(129), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(130), xPosR(mapHeight, amp(10)), amp(1), amp(1), '#C84C0C', 2, "all", true),
        new QuestionBlock(amp(170), xPosR(mapHeight, amp(6)), amp(1), amp(1), '#C84C0C', 2, "all", true),
    
    ]

    const interactibles = [
        ...bricks,
        ...questionBlocks,
    ];
    
    const bgtiles = []
    
    const repeatingbgtiles = [
        new SpriteObject(amp(-7), xPosR(mapHeight, amp(3)), '../sprite/bush2.png', amp(4), amp(1), 1),
        new SpriteObject(amp(0), xPosR(mapHeight, amp(5)), '../sprite/mountain_big.png', amp(5), amp(3), 1),
        new SpriteObject(amp(11), xPosR(mapHeight, amp(3)), '../sprite/bush3.png', amp(5), amp(1), 1),
        new SpriteObject(amp(16), xPosR(mapHeight, amp(4)), '../sprite/mountain_small.png', amp(3), amp(2), 1),
        new SpriteObject(amp(23), xPosR(mapHeight, amp(3)), '../sprite/bush1.png', amp(3), amp(1), 1),
        new SpriteObject(amp(8), xPosR(mapHeight, amp(12)), '../sprite/cloud1.png', amp(3), amp(2), 1),
        new SpriteObject(amp(19), xPosR(mapHeight, amp(13)), '../sprite/cloud1.png', amp(3), amp(2), 1),
        new SpriteObject(amp(27), xPosR(mapHeight, amp(12)), '../sprite/cloud3.png', amp(5), amp(2), 1),
        new SpriteObject(amp(36), xPosR(mapHeight, amp(13)), '../sprite/cloud2.png', amp(4), amp(2), 1),
    ]
    for (let c = 0; c < 5; c++) {
        const newObjects = repeatingbgtiles.map(obj => new SpriteObject(obj.x + (c * amp(48)), obj.y, obj.sprite.src, obj.width, obj.height));
        bgtiles.push(...newObjects);
    }
    
    bgtiles.push(...[
        //flagpole
        // new SpriteObject(amp(198), xPosR(mapHeight, amp(13)), '../sprite/flagpole.png', amp(1), amp(10)),
        //castle
        // new SpriteObject(amp(202), xPosR(mapHeight, amp(7)), '../sprite/castle.png', amp(5), amp(5)),
        // new SpriteObject(amp(202), xPosR(mapHeight, amp(7)), '../sprite/castle.png', amp(5), amp(5)),
        winObjects["castle_1"],
        winObjects["castle_2"],
    ]);
    
    
    const walls = [
        // borderwall
        new Wall(0, -amp(4), amp(1), mapHeight + amp(4), "#00000000", 3), 
        new Wall(mapWidth - amp(1), -amp(4), amp(1), mapHeight + amp(4), "#00000000", 3), 
        
        // new Wall(amp(3), amp(1), amp(20), amp(1), "green", 3), 

        //ground
        // new TileObject(amp(10), xPosR(mapHeight, amp(4)), amp(10), amp(1), '#C84C0C', 2, "../sprite/cobble.png", true),
        new TileObject(-16, xPosR(mapHeight, amp(2)), amp(69) + 16, amp(2), '#C84C0C', 2, "../sprite/cobble.png", true),
        new TileObject(amp(71), xPosR(mapHeight, amp(2)), amp(15), amp(2), '#C84C0C', 2, "../sprite/cobble.png", true),
        new TileObject(amp(89), xPosR(mapHeight, amp(2)), amp(64), amp(2), '#C84C0C', 2, "../sprite/cobble.png", true),
        new TileObject(amp(155), xPosR(mapHeight, amp(2)), mapWidth, amp(2), '#C84C0C', 2, "../sprite/cobble.png", true),
    
        ...interactibles,
        winObjects["footing"],
        ...stairs,
    
        // pipe
        new TileObject(amp(28), xPosR(mapHeight, amp(4)), amp(2), amp(2), '#80D010', 2, "../sprite/pipe1.png"),
        new TileObject(amp(38), xPosR(mapHeight, amp(5)), amp(2), amp(3), '#80D010', 2, "../sprite/pipe2.png"),
        new TileObject(amp(46), xPosR(mapHeight, amp(6)), amp(2), amp(4), '#80D010', 2, "../sprite/pipe3.png"),
        new TileObject(amp(57), xPosR(mapHeight, amp(6)), amp(2), amp(4), '#80D010', 2, "../sprite/pipe3.png"),
        new TileObject(amp(163), xPosR(mapHeight, amp(4)), amp(2), amp(2), '#80D010', 2, "../sprite/pipe1.png"),
        new TileObject(amp(179), xPosR(mapHeight, amp(4)), amp(2), amp(2), '#80D010', 2, "../sprite/pipe1.png"),
    ];

    interactibles.push(...entity);
    
    // INTERACTION
    bus.entity = entity;
    bus.player = player;
    bus.camera = camera;
    bus.compiledWall = new CompiledWall(mapWidth, mapHeight);
    bus.compiledWall.bulkinsert(walls);
    bus.updateObjects.bulkinsert([...interactibles, bus.player]);
    
    
    // DRAW
    bus.compiledWall.compiledwall.forEach(eachcolumn => {
        bus.orderedRender.bulkinsert(eachcolumn);
    });
    bus.orderedRender.bulkinsert(bus.entity);
    bus.orderedRender.insert(bus.player);
    bus.orderedRender.bulkinsert(bgtiles);

    // init
    bus.objinit.player = player;
    bus.objinit.entity = entity;
    bus.objinit.wall = walls;
    bus.objinit.pureSprite = bgtiles;
    
    bus.bgcolor = "#5C94FC";

    bus.leveldata = {
        path: "../room/1-1.json",
        name: "1-1",
        bgm: "../sound/bgm/overworld.ogg",
    }
}