export class StateChangeClass {
    constructor(data = null) {
        this.data = data;
    }

    log(data) {
        if (this.data != data) {
            console.log(data);
        } 
        this.data = data;
    }

    detect(data) {
        if (this.data != data) {
            this.data = data;
            return true;
        }
        this.data = data;
        return false;
    }
}

export const StateChange = new StateChangeClass(null);