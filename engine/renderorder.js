export class RenderOrder {
    constructor(maxlayers) {
        this.length = maxlayers; 
        this.list = Array.from({ length: this.length }, () => []);
        this.identifier = "RenderOrder";
    }

    insert(insertedObj) {
        const index = insertedObj.depth;
        if (index > this.length - 1) {
            index = this.length - 1;
        } else if (index < 0) {
            index = 0;
        }
        this.list[index].push(insertedObj);
    }

    draw(ctx) {
        this.list.forEach(eachcolumn => {
            eachcolumn.forEach((tile) => {
                if (tile.toggledraw) {
                    tile.draw(ctx);
                }
            });
        });
    }

    bulkinsert(insertedObjs) {
        insertedObjs.forEach(eachobj => {
            if (!eachobj.depth) {
                console.log("no object on insertion")
                return;
            }
            this.insert(eachobj, eachobj.depth)
        });
    }

    pauseALL() {
        this.list.forEach(eachcolumn => {
            eachcolumn.forEach((tile) => {
                tile.sequencePaused = true;
            });
        });
    }

    unpauseALL() {
        this.list.forEach(eachcolumn => {
            eachcolumn.forEach((tile) => {
                tile.sequencePaused = false;
            });
        });
    }

    pauselayer(depth, condition) {
        this.list[depth].forEach((tile) => {
            tile.sequencePaused = condition;
        });
    }

    set(obj, condition) {
        const index = this.list[obj.depth].indexOf(obj);
        this.list[obj.depth][index].sequencePaused = condition;
    }

    remove(insertedObj) {
        const objIndex = this.list[insertedObj.depth].indexOf(insertedObj);
        this.list[insertedObj.depth].splice(objIndex, 1);
    }

    empty() {
        this.list = Array.from({ length: this.length }, () => []);
    }
}