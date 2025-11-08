import { GameObject } from './gameobject.js';
import { CoinToss, BrickBreak, FlippedGoomba, ScoreEffect, SpawnItemSprite } from "../engine/animation.js";

import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { bus } from "../engine/bus.js";
import { Mushroom } from './item/mushroom.js';


export class QuestionBlock extends GameObject {
    constructor(x, y, width, height, color, depth = 1, collision = [true, true, true], 
        ceilbounce = false, repetition = 1, item = false, toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, collision, ceilbounce, toggleupdate, togglecollision, toggledraw);
        this.sprite = new Image();
        this.src = "../sprite/questionblock1.png";
        this.sprite.src = this.src;
        
        this.tempX = this.x;
        this.tempY = this.y;
        this.once = false;
        
        this.animation_trigger = false;
        this.bonk = false;
        this.bonk_vel = -1.5;
        this.virtualY = y;
        this.endVirtual = true;
        this.identifier = "QuestionBlock";
        this.active = true;
        this.validItem = ["mushroom", "fire_flower"];
        this.usingItem = this.validItem.includes(item);
        this.item = item;
        this.repetition = (this.usingItem) ? 1 : repetition;
        // this.coin_travel = -10;
        // this.frameExec = new FrameExec(bus.globalCounter);
    } 

    init() {
        if (this.item) {
            this.repetition = 1;
        }
    }

    draw(ctx) {
        if (this.animation_trigger && !this.usingItem) {
            addEffect(new CoinToss(this.x, this.y, 0));
            this.animation_trigger = false;
        }

        // bonk effect
        if (this.bonk) {
            if (this.endVirtual) {this.virtualY = this.y; this.endVirtual = false;}
            this.virtualY += this.bonk_vel;
            this.bonk_vel += 0.3;
            if (this.virtualY > this.y) {
                this.virtualY = this.y;
                this.endVirtual = true;
                this.bonk_vel = -1.5;
                this.bonk = false;

                if (this.repetition < 1) {
                    this.unmount();
                    return;
                } 
            }
        }
        
        this.sprite.src = animation_sequence(
        [
            "../sprite/questionblock1.png",
            "../sprite/questionblock2.png",
            "../sprite/questionblock3.png",
            "../sprite/questionblock2.png",
            "../sprite/questionblock1.png",
            "../sprite/questionblock1.png",
            "../sprite/questionblock1.png",
            "../sprite/questionblock1.png",
        ], bus.globalCounter, 8, this.sequencePaused);
        
        ctx.drawImage(this.sprite, this.x, this.virtualY, 16, 16);
    }

    update() {
        // temporary ranged problem
        if (Math.abs(bus.player.x - this.x) > amp(2)) return;

        if (range_collision(this.x + 7, this.y + this.height, this.width - 14, 1, bus.player)) {
            if (!this.once) {
                playSound("../sound/bump.ogg");
                this.repetition -= 1;
                // this.sprite.src = "../sprite/questionblockactive.png";

                bus.entity.forEach(en => {
                    // adjust the "- 8" for whatever
                    if (range_collision(this.x, this.y - 8, 16, 16, en)) {
                        if (en.hasOwnProperty("enemytype")) {
                            playSound("../sound/kick.ogg");
                            bus.game.score += 100;
                            addEffect(new ScoreEffect(en.x, en.y, 3, "score_1.png"));
                            addEffect(new FlippedGoomba(en.x, en.y, 3));
                            en.destroy();
                        }
                    }
                });

                if(this.usingItem) {
                    switch (this.item) {
                        case "mushroom":
                            playSound("../sound/powerup_appears.ogg");
                            addEffect(new SpawnItemSprite(this.x, this.y, this.depth - 1, "../sprite/item/mushroom1.png", () => {
                                addEntity(new Mushroom(amp(21), xPosR(bus.mapHeight, amp(7)), 16, 16, 1, this.depth - 1))
                            }));
                            break;
                    
                        default:
                            break;
                    }
                } else {
                    playSound("../sound/coin.ogg");
                    bus.game.score += 200;
                }
                
                this.once = true;
                this.animation_trigger = true;
                this.bonk = true;
            }
        } else {
            // this.sprite.src = "../sprite/questionblock.png"
            this.once = false;
        }
    }

    unmount() {
        this.update = () => {};
        this.sprite.src = "../sprite/questionblock_dead.png";
        this.draw = (ctx) => {
            ctx.drawImage(this.sprite, this.x, this.virtualY, 16, 16);
        }
        bus.updateObjects.remove(this);
    }
}

export class Brick extends GameObject {
    constructor(x, y, width, height, color, depth = 1, collision = [true, true, true], ceilbounce = false, toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, collision, ceilbounce, toggleupdate, togglecollision, toggledraw);
        this.sprite = new Image;
        this.src = "../sprite/brick.png";
        this.sprite.src = this.src;
        this.once = false;

        this.bonk = false;
        this.bonk_vel = -1.5;
        this.virtualY = y;
        this.endVirtual = true;
        this.destroynext = false;
        this.identifier = "Brick";
    }

    draw(ctx) {
        if (this.bonk) {
            if (this.endVirtual) {this.virtualY = this.y; this.endVirtual = false;}
            this.virtualY += this.bonk_vel;
            this.bonk_vel += 0.3;
            if (this.virtualY > this.y) {
                this.virtualY = this.y;
                this.endVirtual = true;
                this.bonk_vel = -1.5;
                this.bonk = false;
            }
        }

        ctx.drawImage(this.sprite, this.x, this.virtualY, 16, 16);
    }

    update() {
        if (this.destroynext) {
            this.destroy();
        }
        // temporary ranged problem
        if (Math.abs(bus.player.x - this.x) > amp(2)) return;

        if (range_collision(this.x + 7, this.y + this.height, this.width - 14, 1, bus.player)) {
            if (!this.once) {
                this.once = true;
                bus.entity.forEach(en => {
                    if (range_collision(this.x, this.y - 8, 16, 16, en)) {
                        if (en.hasOwnProperty("enemytype")) {
                            playSound("../sound/kick.ogg");
                            bus.game.score += 100;
                            addEffect(new ScoreEffect(en.x, en.y, 3, "score_1.png"));
                            addEffect(new FlippedGoomba(en.x, en.y, 3));
                            en.destroy();
                        } else if(en.identifier == "Mushroom") {
                            en.dy -= 4;
                        }
                    }
                });

                if (bus.player.playerproperty.state > 1) {
                    playSound("../sound/breakblock.ogg");
                    addEffect(new BrickBreak(this.x, this.y + amp(1), 3));



                    // bus.player.y = Math.round(this.y + this.height + bus.player.jumpSpeed + bus.player.gravity);
                    this.destroynext = true;
                } 
                else {
                    playSound("../sound/bump.ogg");
                    this.bonk = true;
                }
            }
        } else {
            this.once = false;
        }
    }

    destroy() {
        bus.compiledWall.remove(this);
        bus.updateObjects.remove(this);
        bus.orderedRender.remove(this);
    }
}

export class Ice extends GameObject {
    constructor(x, y, width, height, color, depth = 1, collision = [true, true, true], ceilbounce = false, toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, collision, ceilbounce, toggleupdate, togglecollision, toggledraw);
        this.once = false;
        this.identifier = "Ice";
    }

    update() {
        // temporary ranged problem
        if (Math.abs(bus.player.x - this.x) > amp(2)) return;

        if (range_collision(this.x, this.y - 1, this.width, 1, bus.player)) {
            bus.player.acceleration = 0.0625;
            bus.player.deceleration = 0.0625;
            bus.player.maxspeed = 8;
            // if (!this.once) {
            //     this.once = true;
            //     }
        } else {
            if (bus.player.grounded) {
                bus.player.acceleration = 0.25;
                bus.player.deceleration = 0.25;
                bus.player.maxspeed = 3;
            }
            this.once = false;
        }
    }
}

export class MovingObject extends GameObject {
    constructor(x, y, width, height, color, depth = 1, ceilbounce = false, speed, distance, toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, [false, false, false], ceilbounce, toggleupdate, togglecollision, toggledraw);
        this.initialX = x; // Store the initial X position
        this.speed = speed; // Speed of the oscillation
        this.distance = distance; // Distance from the initial position
        this.time = 0; // Time variable to control the sine wave
        this.dx = 0;
        this.dy = 0;
        this.prevtrue = false;
        this.identifier = "MovingObject";
    }

    // Method to update the object's position
    update() { 
        // temporary ranged problem
        if (Math.abs(bus.player.x - this.x) > amp(2)) return;

        // let ceilcollision = true;
        this.dx = this.distance * (Math.sin(this.time) - Math.sin(this.time + this.speed / 8)); 
        this.time += this.speed / 16; // Increment time by the speed factor

                
        // ceil
        if (range_collision(
            bus.player.x + 2, 
            bus.player.y + halfcut(bus.player.dy, false), 
            bus.player.width - 4, 
            halfcut(bus.player.dy, true), this)) 
        {
            bus.player.y = this.y + this.height;
            // wallceilrel = true;
            bus.player.jumpinitial = false;
            bus.player.dy = 0;
        }

        // floor check
        if (range_collision(this.x, this.y - bus.player.dy, this.width, 1, bus.player) && !(bus.player.dy < 0)) {
            // add this.dy > 0 if something else happen
            bus.player.dy = 0;
            bus.player.y = this.y - bus.player.height;
            bus.player.collidingY = this.y - bus.player.height;
            // floorcollflag = true;
            // if(!this.prevfloor) {
            //     // this.dy = wall.y - this.y - this.height;
            //     // this.dy = 0;
            //     this.prevfloor = true;
            // }
            // this.prevfloor = true;
        }

        // this.dx = Math.round(this.distance * Math.sin(this.time)); // Calculate dx using sine function
        // wall check 
        if (range_collision(
            this.x + halfcut(this.dx / 2, false) - bus.player.dx, 
            this.y, 
            this.width + halfcut(this.dx / 2, true) - halfcut(this.dx / 2 + bus.player.dx, false), 
            this.height, bus.player, "x")) {
            bus.player.dx = this.dx;
            // console.log('collided');
            if ((this.x + this.dx) + this.width / 2 > bus.player.x) {
                // bus.player.x -= bus.player.dx;
                bus.player.x = this.x - bus.player.width - this.dx ;
            } else if (this.x + this.dx < bus.player.x) {
                bus.player.x = this.x + this.width - this.dx;
            }
        }


        // if (range_collision(this.x + (this.width - (this.width + Math.abs(this.dx * 2)) + bus.player.dx) / 2, 
        //     this.y, this.width + Math.abs(this.dx * 2) + bus.player.dx, this.height, bus.player, "x") && !wallceilrel) {
        //     // console.log("the wall");
        //     bus.player.dx = this.dx;
        //     if ((this.x + this.dx) + this.width / 2 > bus.player.x) {
        //         // bus.player.x -= bus.player.dx;
        //         bus.player.x = this.x - bus.player.width - this.dx ;
        //     } else if (this.x + this.dx < bus.player.x) {
        //         bus.player.x = this.x + this.width - this.dx;
        //     }
        // }

        // moving player
        if (range_collision(this.x, this.y - 1, this.width, 1, bus.player) && !bus.player.wallcollision) {
            bus.movingPlatform = true;
            this.prevtrue = true;
            bus.player.x += this.dx;
        } else {
            // if (this.prevtrue) {
            //     // DELETE WHEN NESESARRY
            //     bus.player.dx = this.dx * 3;
            //     this.prevtrue = false;
            // }
            bus.movingPlatform = false;
        }
        
        this.x += this.dx;

        // this.x = this.initialX + this.dx; // Update the x position based on initial position and dx
    }
}