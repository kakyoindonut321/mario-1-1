import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { bus } from "../engine/bus.js";

export class CompiledWall {
    constructor(mapWidth, mapHeight) {
        this.mapWidth = mapWidth;
        this.mapHeight = mapHeight;
        this.compiledwallLength = (Math.ceil(mapWidth) / 16) + 1;
        this.compiledwall = Array.from({ length: this.compiledwallLength}, () => []);
        this.identifier = "CompiledWall";
    }

    insert(wall) {
        if (wall.width <= bus.screenWidth) {
            this.compiledwall[parseInt(wall.x / 16)].push(wall);
        } else {
            this.compiledwall[this.compiledwallLength - 1].push(wall);
        }
    }

    bulkinsert(walls) {
        walls.forEach(objs => {
            if (objs.width <= bus.screenWidth) {
                this.compiledwall[parseInt(objs.x / 16)].push(objs);
            } else {
                this.compiledwall[this.compiledwallLength - 1].push(objs);
            }
        }); 
    }

    collidingArea(objX) {
        const ampeddivOBJX = parseInt(ampdiv(objX));
        const ampeddivScreenWidth = ampdiv(bus.screenWidth);
        const cutarray = failsafeSLICE(this.compiledwall, 
            ampeddivOBJX - parseInt(ampeddivScreenWidth / 2) - parseInt(ampeddivScreenWidth), 
                ampeddivOBJX + parseInt(ampeddivScreenWidth / 2));
        
        cutarray.push(this.compiledwall[this.compiledwall.length - 1]);
        const spreadcut = [];
        cutarray.forEach(colum => {
            colum.forEach(obj => {
                if (obj.togglecollision) {
                    spreadcut.push(obj);
                }
            });
        });
        return spreadcut;
    }

    remove(theObject) {
        const location = ampdiv(theObject.x);
        const index = this.compiledwall[location].indexOf(theObject);
        this.compiledwall[location].splice(index, 1);
    }

    empty() {
        this.compiledwall = Array.from({ length: this.compiledwallLength}, () => []);
    }
}