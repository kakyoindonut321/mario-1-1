import { Instance } from './instance.js';
import { ScoreEffect } from "../engine/animation.js";
import { SpriteObject } from "./spriteobject.js";
import { TileObject } from "./tileobject.js";
import { FlagRaise } from "../engine/animation.js";

import * as exports from '../../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { bus } from "../../engine/bus.js";
import { addEffect, playSound } from '../script/functions.js';

export class Flagpole extends Instance {
    constructor(x, y, depth = 1, toggleupdate = true, toggledraw = true) {
        super(x, y, amp(1), amp(10), "black", depth, toggleupdate, true, toggledraw);
        this.stage = 0
        this.timer = 0;

        this.sprite = new Image();
        this.src = "../sprite/flagpole.png";
        this.sprite.src = this.src;

        this.flagsprite = new Image();
        this.flagsprite.src = "../sprite/flag.png";
        this.flagX = this.x - 8;
        this.flagY = this.y + amp(1) - 1;
        this.startpull = false;
        this.endpull = false;
        // this.anispeed = 10;
        
        this.playersprite = new Image();
        this.spritefolder = "../sprite/mario/small";
        this.playersprite.src = this.spritefolder + "/right/climb1_right.png";
        this.playerstate = 0;
        this.pH = 16;
        this.pX = this.flagX;
        this.pY = this.flagY;
        this.clear = false;

        this.identifier = "Flagpole";
    }

    init() {
        this.scoreaudio = new Audio("../sound/score.ogg");

        this.flagsprite = new Image();
        this.flagsprite.src = "../sprite/flag.png";
        this.playersprite = new Image();
        this.spritefolder = "../sprite/mario/small";
        this.playersprite.src = this.spritefolder + "/right/climb1_right.png";

        // this.castle = [
        //     new SpriteObject(this.x + amp(4), this.y + amp(6), "../sprite/castle_firsthalf.png", 40, 80, 9),
        //     new SpriteObject(this.x + amp(4) + 40, this.y + amp(6), "../sprite/castle_secondhalf.png", 40, 80, 12),
        // ];

        // this.footstand = ;
        
        // bus.orderedRender.bulkinsert(this.castle);
        // bus.compiledWall.insert(this.footstand);
        // bus.orderedRender.insert(this.footstand);

        
        // new SpriteObject(amp(202), xPosR(mapHeight, amp(7)), '../sprite/castle.png', amp(5), amp(5)),
    }

    draw(ctx) {
        // flag
        ctx.drawImage(this.sprite, this.x, this.y, amp(1), amp(10));
        ctx.drawImage(this.flagsprite, this.flagX, this.flagY, amp(1), amp(1));

        if (this.stage > 0) {
            ctx.drawImage(this.playersprite, this.pX, this.pY, amp(1), this.pH);      
        }

        // new SpriteObject(amp(202), xPosR(mapHeight, amp(7)), '../sprite/castle.png', amp(5), amp(5)),
        // ctx.drawImage(this.castlesprite[0], this.x + amp(4), this.y + amp(6), 40, 80);
        // ctx.drawImage(this.castlesprite[1], this.x + amp(4) + 40, this.y + amp(6), 40, 80);
    }

    update() {
        if (Math.abs(bus.player.x - this.x) > amp(15)) return;
        this.playerstate = bus.player.playerproperty.state;

        if (range_collision(this.x, this.y, amp(1), amp(10), bus.player)) {
            bus.game.endbgm();
            this.pY = bus.player.y; 
            
            const scoreEffect = addEffect(new ScoreEffect(this.x + amp(1), this.y + amp(9), 3, "score_4.png", amp(8), -1.5));

            if (this.playerstate > 1) {
                this.spritefolder = "../sprite/mario/big";
                this.pH = 32
            };
            if (this.pY < this.flagY) this.pY = this.flagY;
            if (this.pY > this.y + amp(10)) this.pY = this.y + amp(10);

            bus.game.stoptimer = true;
            this.startpull = true;
            bus.orderedRender.pauseALL();
            bus.player.toggledraw = false;
            bus.updateObjects.disableAll();

            bus.updateObjects.set(this, true);
            bus.orderedRender.set(this, true);

            bus.updateObjects.set(scoreEffect, true);
            bus.orderedRender.set(scoreEffect, true);

            playSound("../sound/flagpole.ogg");
            this.stage = 1;
            this.update = this.state1;
        }

    }

    state1() {
        if (this.startpull) {
            this.flagY += 1.5;
            if (this.pY < this.y + this.height - this.pH) {
                this.pY += 1.5;
                this.playersprite.src = animation_sequence([
                    this.spritefolder + "/right/climb1_right.png",
                    this.spritefolder + "/right/climb2_right.png"
                ], bus.globalCounter, 5, false);
            } else {
                this.playersprite.src = this.spritefolder + "/right/climb1_right.png"
            }

            if (this.flagY >= this.y + this.height - amp(1)) {
                this.timer = 50;

                this.playersprite.src = this.spritefolder + "/left/climb1_left.png";
                this.pX += amp(1);
                this.update = this.state2;
            }
        }
    }

    state2() {
        if (this.timer > 0 && this.stage == 1) {
            this.timer -= 1;
            return;
        };
        if (this.stage == 1) {
            // this.scoreaudio.volume = 0.8;
            this.pY += 15;
            this.pX += 8;
            this.stage = 2;
            this.playersprite.src = this.spritefolder + "/right/idle_right.png";
            playSound("../sound/stage_clear.ogg", 1.0, () => {
                this.clear = true;
            });
        }
        this.playersprite.src = animation_sequence([
            this.spritefolder + "/right/walk1_right.png",
            this.spritefolder + "/right/walk2_right.png",
            this.spritefolder + "/right/walk3_right.png",
        ], bus.globalCounter, 3, false);
        
        if (this.pX < this.x + amp(7)) {
            this.pX += 1;
            bus.camera.followCoor(this.pX, this.pY, 16, this.pH, 0.1);
        };


        
        if (this.pX > this.x + amp(2)) {
            if (bus.game.timer > 60) {
                bus.game.timer -= 60;
                bus.game.score += 50;
                // this.scoreaudio.play();
                if (this.timer < 0) {
                    this.timer = 2;
                    playSound("../sound/score.ogg", 0.8);
                } else {
                    this.timer -= 1;
                }
            } else {
                if (this.clear) {
                    this.timer = 100;
                    addEffect(new FlagRaise(this.x + amp(6), this.y + amp(6) - 8, 3));
                    this.update = this.state3;
                }
            }
        };
    }

    state3() {
        if (this.timer > 0 && this.stage == 2) {
            this.timer -= 1;
            return;
        };
        if (this.stage == 2) {
            // this.scoreaudio.volume = 0.8;
            this.stage = 3;
            bus.game.start = false;
            bus.game.levelEnd = false;
        }
        
    }

    destroy() {
        let index = bus.entity.indexOf(this);
        bus.entity.splice(index, 1);
        bus.orderedRender.remove(this);
        bus.updateObjects.remove(this);

        
        bus.orderedRender.remove(this.castle[0]);
        bus.orderedRender.remove(this.castle[1]);
    }
}