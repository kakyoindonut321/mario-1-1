import { InstanceItem } from '../instance.js';
import { ScoreEffect } from "../../engine/animation.js";

import * as exports from '../../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { bus } from "../../engine/bus.js";

export class Mushroom extends InstanceItem {
    constructor(x, y, width, height, walkdirection, depth = 1, toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, 16, 16, "black", depth, toggleupdate, togglecollision, toggledraw);
        this.gravity = 0.3;
        this.acceleration = 0.25;
        this.deceleration = 0.25;
        this.maxspeed = 0.75;
        this.grounded = false;
        this.mapWidth = bus.mapWidth;
        this.mapHeight = bus.mapHeight;
        this.prevfloor = false;
        this.prevceil = false;
        this.wallcollision = false;
        this.prevX = 0;
        this.prevY = 0;

        this.sprite = new Image();
        this.src = "../sprite/item/mushroom1.png";
        this.sprite.src = this.src;
        // this.anispeed = 10;

        this.collidingY = this.mapHeight - this.height;
        this.grounded = this.y >= this.collidingY;
        this.walkdirection = walkdirection;
        this.checkedWall = [];
        this.identifier = "Mushroom";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y,this.width, this.height);
    }

    update() {
        if (Math.abs(bus.player.x - this.x) > amp(15)) return;

        // jump  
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

        if (range_collision(this.x, this.y, this.width, this.height, bus.player)) {
            playSound("../sound/powerup.ogg");
            bus.player.playerproperty.state = 2;
            bus.game.score += 500;
            addEffect(new ScoreEffect(this.x, this.y, 3, "score_4.png"));
            this.destroy();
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
                // add this.dy > 0 if something else happen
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