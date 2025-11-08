import { Instance } from './instance.js';
import { MarioDead, BigMarioTransition, SmallMarioTransition } from "../engine/animation.js";
import { StateChangeClass } from "../engine/statechange.js";

import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { bus } from "../engine/bus.js";

export class Mario extends Instance {
    constructor(x, y, width, height, color, depth = 1) {
        super(x, y, 16, 16, color, depth);
        this.gravity = 0.4;
        this.jumpSpeed = 0;
        this.jumpMaxSpeed = 3;
        this.jumpdistance = 0;
        this.jumpinitial = true;
        this.acceleration = 0.15;
        this.deceleration = 0.15;
        this.maxspeed = 3;
        this.groundcheck = false;
        this.mapWidth = bus.mapWidth;
        this.mapHeight = bus.mapHeight;
        this.prevfloor = false;
        this.prevceil = false;
        this.floorcollflag = false;
        this.ceilcollision = false;
        this.wallceilrel = false;
        this.wallcollision = false;
        this.maxjump = 60;
        this.prevX = 0;
        this.prevY = 0;

        // 0 = dead
        // 1 = small
        // 2 = big
        // 3 = fireflower
        // 4 = star
        this.playerproperty = {
            state: 1,
        };

        this.facingDirection = 1;

        this.spritefolder = "../sprite/mario/small";
        this.sprite = new Image();
        this.src = this.spritefolder + "/right/idle_right.png";
        this.sprite.src = this.src;
        // this.anispeed = 10;

        this.collidingY = this.mapHeight - this.height;
        this.groundcheck = this.y >= this.collidingY;
        this.grounded = false;
        this.freefall = 0;
        // coyote time range from 1-10, 1 is just too small, 10 is too much, so in between
        this.coyotetime = 6;
        this.deathanimationtimer = 30;
        this.invisibilityframe = false;
        this.ifcounter = 120;
        this.checkedWall = [];

        this.statelistener = new StateChangeClass(this.playerproperty.state);
        this.listenman = new StateChangeClass(this.grounded);
        this.heightlistener = new StateChangeClass(this.height);
        this.prevdown = false;

        if (this.playerproperty.state == 1) {
            this.spritefolder = "../sprite/mario/small";
        } else if (this.playerproperty.state == 2) {
            this.spritefolder = "../sprite/mario/small";
        }
        this.identifier = "Mario";
    }

    init() {
        this.statelistener = new StateChangeClass(this.playerproperty.state);
        if (this.playerproperty.state == 1) {
            this.spritefolder = "../sprite/mario/small";
        } else if (this.playerproperty.state == 2) {
            this.spritefolder = "../sprite/mario/small";
        }

        this.servername = window.location.origin;
        this.heightlistener = new StateChangeClass(this.height);
    }

    draw(ctx) {
        if (this.playerproperty.state < 1) {
            bus.orderedRender.pauseALL();
            bus.updateObjects.disableAll();
            this.sprite.src = "../sprite/mario/mario_dead.png";
            ctx.drawImage(this.sprite, this.x, this.y,this.width, this.height);
            if (this.deathanimationtimer < 1) {
                addEffect(new MarioDead(this.x, this.y, 10));
                // bus.sequencePaused = false;
                // bus.updateObjects.enableAll();bus.game.stoptimer = false;
                this.destroy();
                setTimeout(() => {bus.game.playerdeath = true;}, 2500);
            }
            this.deathanimationtimer -= 1;
            return;
        }

        
        if (this.jumpdistance > 0) {
            if (this.facingDirection == 1) {
                this.sprite.src = this.spritefolder + "/right/jump_right.png";
            } else {
                this.sprite.src = this.spritefolder + "/left/jump_left.png";
            }
        } else {
            if (bus.keyState['ArrowRight']) {
                if (this.dx < -1 || this.dx == -1) {
                    this.sprite.src = this.spritefolder + "/right/turning_right.png";
                } else {
                    this.facingDirection = 1;
                    this.sprite.src = animation_sequence([
                        this.spritefolder + "/right/walk1_right.png",
                        this.spritefolder + "/right/walk2_right.png",
                        this.spritefolder + "/right/walk3_right.png",
                    ], bus.globalCounter, 10 / preventZero(parseInt(this.dx)), this.sequencePaused);
                }
            } else if (bus.keyState['ArrowLeft']) {
                if (this.dx > 1) {
                    this.sprite.src = this.spritefolder + "/left/turning_left.png";
                } else {
                    this.facingDirection = -1;
                    this.sprite.src = animation_sequence([
                        this.spritefolder + "/left/walk1_left.png",
                        this.spritefolder + "/left/walk2_left.png",
                        this.spritefolder + "/left/walk3_left.png",
                    ], bus.globalCounter, 10 / preventZero(parseInt(Math.abs(this.dx))), this.sequencePaused );
                } 
            } else {
                if (this.facingDirection == 1) {
                    this.sprite.src = this.spritefolder + "/right/idle_right.png";
                } else {
                    this.sprite.src = this.spritefolder + "/left/idle_left.png";
                }
            }
        } 
        if (bus.keyState['ArrowDown'] && this.playerproperty.state > 1) {
            if (this.facingDirection == 1) {
                this.sprite.src = "../sprite/mario/big/right/crouch_right.png";
            } else if (this.facingDirection == -1) {
                this.sprite.src = "../sprite/mario/big/left/crouch_left.png";
            } 
        }

        // flicker
        if (this.invisibilityframe) {
            if(bus.globalCounter % 2 == 0) {
                this.sprite.src = "../sprite/16x16_empty.png";
            } 
        }

        // PROBLEM IN HERE WITH TURNING LEFT AND THEN TURNING RIGHT, IT SAYS UNDEFINED IN THE SPRITE
        // THIS IS A QUICK SOLUTION, VERY BAD BUT QUICK
        if (this.sprite.src == this.servername + "/undefined") {
            this.sprite.src = "../sprite/mario/small/left/walk2_left.png";
        }
        ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);
        
        // ctx.fillStyle = "#ff0000";
        // // ctx.fillRect(this.x + this.dx, this.y + + this.dy, this.width, this.height);
        // ctx.fillRect(this.x + 6, this.y + halfcut(this.dy, true), this.width - 12, halfcut(this.dy, false));
        // ctx.fillStyle = "#00ff00";
        // ctx.fillRect(this.x + 3, this.y + this.height, this.width - 6, halfcut(this.dy, true));
        // ctx.fillStyle = "#0000ff50";
        // ctx.fillRect(this.x + this.dx, this.y, this.width, this.height);
    }

    transition() {
        switch (this.playerproperty.state) {
            case 1:
                this.y += 16;
                this.height = 16;
                this.spritefolder = "../sprite/mario/small";
                bus.orderedRender.unpauseALL();
                bus.player.toggledraw = true;
                bus.updateObjects.enableAll();
                break;
            case 2:
                this.y -= 16;
                this.height = 32;
                this.spritefolder = "../sprite/mario/big";
                bus.orderedRender.unpauseALL();
                bus.player.toggledraw = true;
                bus.updateObjects.enableAll();
                break;
            case 3:
                break;
        
            default:
                break;
        }  
    }

    update() {
        if (this.statelistener.detect(this.playerproperty.state)) {
            switch (this.playerproperty.state) {
                case 0:
                    bus.game.stoptimer = true;
                    bus.game.endbgm();
                    playSound("../sound/mariodie.ogg");
                    break;
                case 1:
                    bus.orderedRender.pauseALL();
                    bus.player.toggledraw = false;
                    bus.updateObjects.disableAll();
                    addEffect(new SmallMarioTransition(this.x, this.y, 3, this.transition.bind(this)));
                    console.log("this part of the code needs fixing");
                    break;
                case 2:
                    bus.orderedRender.pauseALL();
                    bus.player.toggledraw = false;
                    bus.updateObjects.disableAll();
                    addEffect(new BigMarioTransition(this.x, this.y - amp(1), 3, this.transition.bind(this)));
                    break;
                case 3:
                    break;
            
                default:
                    break;
            }
        }
        if (this.playerproperty.state < 1) return;

        if (this.invisibilityframe) {
            this.ifcounter -= 1;
        } 
        if (this.ifcounter < 0) {
            this.ifcounter = 120;
            this.invisibilityframe = false;
        }
        
        // this.listenman.log(this.grounded);
        this.groundcheck = this.y >= this.collidingY;
        this.grounded = (this.freefall > 1 || this.jumpdistance > 0) ? false : true;

        if (bus.keyState[' '] && this.jumpinitial) {
            if (this.jumpSpeed == 0) {
                playSound("../sound/jump_super.ogg");
            }
            if (this.jumpdistance < this.maxjump) {
                this.jumpSpeed = (this.jumpSpeed < 1) ? this.jumpSpeed + 1 : this.jumpMaxSpeed;
                this.jumpdistance += this.jumpSpeed;
            } else {
                this.jumpinitial = false;
            }
            this.dy = -this.jumpSpeed;
        } else {
            if (this.groundcheck) {
                this.jumpinitial = true;
                this.jumpdistance = 0;
                this.dy = 0;
                this.jumpSpeed = 0;
                this.y = this.collidingY;
                this.freefall = 0;
            } else {
                this.freefall += 1;
                if (this.freefall > 1 && this.freefall < this.coyotetime && this.dy > 0 
                    && this.jumpSpeed == 0) {
                    this.jumpinitial = true;
                } else {
                    this.jumpinitial = false;
                }
                this.dy += this.gravity;
            }
        }

        if (bus.keyState['ArrowRight']) {
            this.dx += this.acceleration;
            if (this.dx > this.maxspeed) {
                this.dx = this.maxspeed;
            }
        } else if (bus.keyState['ArrowLeft']) {
            this.dx -= this.acceleration;
            if (this.dx < -this.maxspeed) {
                this.dx = -this.maxspeed;
            }
        } else {
            if (this.dx > 0) {
                this.dx -= this.deceleration;
                this.dx = halfcut(this.dx, true);
            } else {
                this.dx += this.deceleration;
                this.dx = halfcut(this.dx, false);
            }
        }


        // crouch
        if (bus.keyState['ArrowDown'] && this.playerproperty.state > 1) {
            this.prevdown = true;
            if (this.grounded) this.dx = 0;
            if (this.heightlistener.detect(this.height)) {
                this.y += 8;
            }
            this.height = 24;
        } 
        else if (this.playerproperty.state > 1 && this.prevdown) {
            this.height = 32;
            this.prevdown = false;
            if (this.heightlistener.detect(this.height)) {
                this.y -= 8;
            }
        }

        // Wrap around the world edges
        if (this.x + this.width < 0) {
            this.x = this.mapWidth;
        } else if (this.x > this.mapWidth) {
            this.x = -this.width;
        }

        // COLLISION ------------------------------------------------------------------------
        this.floorcollflag = false;
        this.ceilcollision = false;
        this.wallcollision = false;
        this.wallceilrel = false;

        this.checkedWall = [];
        this.checkedWall = bus.compiledWall.collidingArea(this.x);
        for (const wall of this.checkedWall) {
            this.wallceilrel = false;


            // ceiling check
            // if (range_collision(this.x, this.y + halfcut(this.dy, false), this.width, halfcut(this.dy, true), wall) && wall.ceilcol) {
                if (range_collision(this.x + 6, this.y + halfcut(this.dy, false), 
                        this.width - 12, halfcut(this.dy, true), wall)) {
                    this.y = wall.y + wall.height;
                    this.ceilcollision = true;
                    this.wallceilrel = true;
                    // could set this to comment
                    this.jumpinitial = false;
                    this.dy = 0;
                }
            // }

            // floor check
            // if (range_collision(this.x, this.y + this.height, this.width, 
            //     halfcut(this.dy, true), wall, "floor") && this.dy > 0 && wall.floorcol ) {
                    // add this.dy > 0 if something else happen
                if (range_collision(this.x + 3, this.y + this.height, this.width - 6, 
                halfcut(this.dy, true), wall, "floor")) {
                    this.y = wall.y - this.height;
                    this.collidingY = wall.y - this.height;
                    this.floorcollflag = true;
                    this.dy = 0;
                } 
            // }


            // wall check
            if (range_collision(this.x + this.dx, this.y, this.width, this.height, wall, "x") &&
                wall.wallcol && !this.wallceilrel) { 
                this.wallcollision = true;
                this.dx = 0;
                if ((wall.x + wall.dx) + wall.width / 2 > this.x) {
                    // this.x -= this.dx;
                    this.x = wall.x - this.width - wall.dx ;
                } else if (wall.x + wall.dx < this.x) {
                    this.x = wall.x + wall.width - wall.dx;
                }
            }
        }

        // floor limit, it is IMPOSSIBLE for player to fall below this
        if (!this.floorcollflag) {            
            // when the floor limit is the most bottom ground 
            // this.collidingY = this.mapHeight - this.height;
            // when the floor limit is below the most bottom ground
            this.collidingY = this.mapHeight;

        }
        
        // temporary out of bound teleport death solution
        if (this.y == this.mapHeight) {
            bus.game.endbgm();        
            playSound("../sound/mariodie.ogg");
            this.playerproperty.state = 0;
            // this.x = amp(4);
            // this.y = xPosR(this.mapHeight, amp(3));
            // this.jumpinitial = false;
        }

        if (this.wallceilrel && this.grounded && this.height > 16) {
            console.log("DOOR STUCK");
        }
        
        this.x += this.dx;
        this.y += this.dy;

        this.prevX = this.x;
        // TURN THIS ON OR OFF
        this.x = Math.round(this.x);
        this.y = Math.round(this.y);
        // if (!bus.movingPlatform) {
        //     this.x = Math.round(this.x);
        //     this.y = Math.round(this.y);
        // }
        
        bus.camera.follow(bus.player);
    }

    

    destroy() {
        // let index = bus.entity.indexOf(this);
        // bus.entity.splice(index, 1);
        bus.orderedRender.remove(this);
        bus.updateObjects.remove(this);
    }
}
