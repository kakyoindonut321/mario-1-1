import { InstanceEnemy } from '../instance.js';
import { SquashedGoomba, FlippedGoomba, ScoreEffect } from "../../engine/animation.js";

import * as exports from '../../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { bus } from "../../engine/bus.js";

export class Koopa extends InstanceEnemy {
    constructor(x, y, width, height, walkdirection, depth = 1, toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, 16, 24, "black", depth, "Koopa", toggleupdate, togglecollision, toggledraw);
        this.gravity = 0.3;
        this.acceleration = 0.25;
        this.deceleration = 0.25;
        this.maxspeed = 0.5;
        this.shellspeed = 2.5;
        this.grounded = false;
        this.mapWidth = bus.mapWidth;
        this.mapHeight = bus.mapHeight;
        this.prevfloor = false;
        this.prevceil = false;
        this.wallcollision = false;
        this.prevX = 0;
        this.prevY = 0;

        this.spritefolder = "../sprite/";

        this.sprite = new Image();
        this.src = "../sprite/enemy/koopa/left/koopa1.png";
        this.sprite.src = this.src;
        this.anispeed = 10;

        this.collidingY = this.mapHeight - this.height;
        this.grounded = this.y >= this.collidingY;
        this.walkdirection = walkdirection;
        this.hitcooldown = 0;
        // this.selfdestruct = false;
        // this.destructiontimer = 30;

        this.checkedWall = [];
        this.identifier = "Koopa";
        this.state = false; 
        this.slidestate = false;
        this.turnbacktimer = 0; 
    }

    draw(ctx) {
        let pathdir = (this.walkdirection == -1) ? "left" : "right";

        if (this.state) {
            this.sprite.src = "../sprite/enemy/koopa/shell1.png";
            if (this.turnbacktimer > 200) {
                this.sprite.src = animation_sequence(
                [
                    "../sprite/enemy/koopa/shell1.png",
                    "../sprite/enemy/koopa/shell2.png",
                ], bus.globalCounter, 10, this.sequencePaused);
            }
        } else {
            this.sprite.src = animation_sequence(
            [
                `../sprite/enemy/koopa/${pathdir}/koopa1.png`,
                `../sprite/enemy/koopa/${pathdir}/koopa2.png`,
            ], bus.globalCounter, 27, this.sequencePaused);
        }
        
        ctx.drawImage(this.sprite, this.x, this.y,this.width, this.height);
    }

    update() {
        if (Math.abs(bus.player.x - this.x) > amp(15)) return;

        this.grounded = this.y >= this.collidingY;
        if (this.grounded) {
            this.dy = 0;
            this.y = this.collidingY;
        } else {
            this.dy += this.gravity;
        }

        this.dx = this.maxspeed * this.walkdirection;

        // Wrap around the world edges
        if (this.x + this.width < 0) {
            this.x = this.mapWidth;
        } else if (this.x > this.mapWidth) {
            this.x = -this.width;
        }

        if (range_collision(this.x, this.y - 4, this.width, this.height, bus.player, "ceil") 
                && bus.player.dy > 0  &&  !(bus.player.playerproperty.state < 1) ) {
            playSound("../sound/stomp.ogg");
            bus.player.dy = -3;
            this.dx = 0;
            this.height = 16;
            this.y += 12;
            this.state = true;
            // this.sprite.src = "../sprite/enemy/koopa/shell1.png";
            this.tempUpdate = this.update;
            this.update = this.shell;
            return;
        } else if (range_collision(this.x, this.y, this.width, this.height, bus.player, "x")) {
            if (!bus.player.invisibilityframe) {
                bus.player.invisibilityframe = true;
                bus.player.playerproperty.state -= 1;
                if (bus.player.playerproperty.state > 0) playSound("../sound/pipe.ogg");
            }
        }



        // COLLISION -----------------------------------------------------------------------------------------
        let floorcollflag = false;
        let ceilcollision = false;
        let wallceilrel = false;
        this.wallcollision = false;

        this.checkedWall = [];
        this.checkedWall = bus.compiledWall.collidingArea(this.x);

        for (const wall of this.checkedWall) {
            wallceilrel = false;

            if (range_collision(this.x + 3, this.y + this.height, this.width - 6, 
            halfcut(this.dy, true), wall, "floor")) {
                this.y = wall.y - this.height;
                this.collidingY = wall.y - this.height;
                floorcollflag = true;
                this.dy = 0;
            } 


            // wall check
            if (range_collision(this.x + this.dx, this.y, this.width, this.height, wall, "x") &&
                wall.wallcol && !wallceilrel) { 
                this.wallcollision = true;
                this.dx = 0;
                this.walkdirection = revsn(this.walkdirection);
                if ((wall.x + wall.dx) + wall.width / 2 > this.x) {
                    // this.x -= this.dx;
                    this.x = wall.x - this.width - wall.dx ;
                } else if (wall.x + wall.dx < this.x) {
                    this.x = wall.x + wall.width - wall.dx;
                }
            }
        }

        // floor limit, it is IMPOSSIBLE for player to fall below this
        if (!floorcollflag) {            
            // when the floor limit is the most bottom ground 
            // this.collidingY = this.mapHeight - this.height;
            // when the floor limit is below the most bottom ground
            this.collidingY = this.mapHeight;

        }

        if (this.y == this.mapHeight) {
            this.destroy();
        }


        
        this.x += this.dx;
        this.y += this.dy;
        
        this.prevX = this.x;
        // this.x = Math.round(this.x);
        // this.y = Math.round(this.y);
    }

    tempUpdate(){

    }

    shell() {
        if (Math.abs(bus.player.x - this.x) > amp(15)) return;

        if (this.turnbacktimer > 300) {
            this.turnbacktimer = 0;
            this.walkdirection = Math.random() < 0.5 ? -1 : 1;
            this.height = 24;
            this.y -= 16;
            this.state = false;
            this.update = this.tempUpdate;
        }

        this.grounded = this.y >= this.collidingY;
        if (this.grounded) {
            this.dy = 0;
            this.y = this.collidingY;
        } else {
            this.dy += this.gravity;
        }

        if (this.slidestate) {
            this.turnbacktimer = 0;
            this.dx = this.shellspeed * this.walkdirection;
        }

        // Wrap around the world edges
        if (this.x + this.width < 0) {
            this.x = this.mapWidth;
        } else if (this.x > this.mapWidth) {
            this.x = -this.width;
        }

        if (range_collision(this.x, this.y - 4, this.width, this.height, bus.player, "ceil") 
                && bus.player.dy > 0  &&  !(bus.player.playerproperty.state < 1) ) {
            bus.player.dy = -5;
            playSound("../sound/kick.ogg");
            
            if (this.slidestate) {
                this.dx = 0;
                this.slidestate = false;
            } else { 
                this.slidestate = true;
                this.walkdirection = (centervalue(bus.player.x, bus.player.height) < 
                    centervalue(this.x, this.height)) ? 1 : -1;
            }
        } else if (range_collision(this.x, this.y, this.width, this.height, bus.player, "x")) {
            if (this.slidestate) {
                if (this.hitcooldown < 0) {
                    if (!bus.player.invisibilityframe) {
                        bus.player.invisibilityframe = true;
                        bus.player.playerproperty.state -= 1;
                        if (bus.player.playerproperty.state > 0) playSound("../sound/pipe.ogg");
                    }
                }
            } else {
                playSound("../sound/kick.ogg");
                bus.player.dx = 0;
                this.slidestate = true;
                this.walkdirection = bus.player.facingDirection;
                this.hitcooldown = 10;
            }
        }
        this.turnbacktimer += 1;
        this.hitcooldown = (this.hitcooldown < 0) ? 0 : this.hitcooldown - 1;


        // COLLISION -----------------------------------------------------------------------------------------
        
        // goomba col
        bus.entity.forEach(en => {
            if (range_collision(this.x, this.y, 16, 16, en)) {
                if (en.hasOwnProperty("enemytype")) {
                    if (en.enemytype == "Goomba") {
                        playSound("../sound/kick.ogg");
                        bus.game.score += 500;
                        addEffect(new ScoreEffect(en.x, en.y, 3, "score_4.png"));
                        en.destroy();
                        addEffect(new FlippedGoomba(en.x, en.y, 3));
                    }
                }
            }
        });
        // normal col
        let floorcollflag = false;
        let ceilcollision = false;
        let wallceilrel = false;
        this.wallcollision = false;

        this.checkedWall = [];
        this.checkedWall = bus.compiledWall.collidingArea(this.x);

        for (const wall of this.checkedWall) {
            wallceilrel = false;

            if (range_collision(this.x + 3, this.y + this.height, this.width - 6, 
            halfcut(this.dy, true), wall, "floor")) {
                this.y = wall.y - this.height;
                this.collidingY = wall.y - this.height;
                floorcollflag = true;
                this.dy = 0;
            }


            // wall check
            if (range_collision(this.x + this.dx, this.y, this.width, this.height, wall, "x") &&
                wall.wallcol && !wallceilrel) { 
                this.wallcollision = true;
                this.dx = 0;
                this.walkdirection = revsn(this.walkdirection);
                if ((wall.x + wall.dx) + wall.width / 2 > this.x) {
                    // this.x -= this.dx;
                    this.x = wall.x - this.width - wall.dx ;
                } else if (wall.x + wall.dx < this.x) {
                    this.x = wall.x + wall.width - wall.dx;
                }
            }
        }

        // floor limit, it is IMPOSSIBLE for player to fall below this
        if (!floorcollflag) {            
            // when the floor limit is the most bottom ground 
            // this.collidingY = this.mapHeight - this.height;
            // when the floor limit is below the most bottom ground
            this.collidingY = this.mapHeight;

        }

        if (this.y == this.mapHeight) {
            this.destroy();
        }


        
        this.x += this.dx;
        this.y += this.dy;
        
        this.prevX = this.x;
        // this.x = Math.round(this.x);
        // this.y = Math.round(this.y);
    }

    destroy() {
        let index = bus.entity.indexOf(this);
        bus.entity.splice(index, 1);
        bus.orderedRender.remove(this);
        bus.updateObjects.remove(this);
    }
}




