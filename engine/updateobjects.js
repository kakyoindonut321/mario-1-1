export class UpdateObjects {
    constructor() {
        this.updatelist = [];
        this.identifier = "UpdateObjects";
    }

    disableAll() {
        this.updatelist.forEach(each => {
            each.toggleupdate = false;
        });
    }
    
    disableAllExcept(obj) {
        this.updatelist.forEach(each => {
            if (each == obj) return;
            each.toggleupdate = false;
        });
    }
    
    enableAll() {
        this.updatelist.forEach(each => {
            each.toggleupdate = true;
        });
    }

    set(obj, condition) {
        const index = this.updatelist.indexOf(obj);
        this.updatelist[index].toggleupdate = condition;
    }

    insert(theObject) {
        this.updatelist.push(theObject);    
    }

    bulkinsert(theObjects) {
        this.updatelist.push(...theObjects);    
    }

    update() {
        this.updatelist.forEach(obj => {
            if (obj.toggleupdate) {
                obj.update();
            }
        });
    }

    remove(theObject) {
        const index = this.updatelist.indexOf(theObject);
        this.updatelist.splice(index, 1);
    }

    empty() {
        this.updatelist = [];
    }
}