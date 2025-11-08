export class Camera {
    constructor(x, y, width, height, mapWidth, mapHeight) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.followDelay = 0.25; // Adjust this value for more or less delay
        this.mapWidth = mapWidth;
        this.mapHeight = mapHeight;
        this.identifier = "Camera";
    }

    follow(target) {
        // Horizontal follow with delay
        this.x += (target.x + target.width / 2 - this.width / 2 - this.x) * this.followDelay;
        // this.y += (target.y + target.height / 2 - this.height / 2 - this.y) * this.followDelay;

        // Ensure the camera does not go outside the world bounds
        if (this.x < 0) {
            this.x = 0
        };
        if (this.x + this.width > this.mapWidth) {
            this.x = this.mapWidth - this.width
        };
    }

    followCoor(x, y, width, height, delay) {
        // shit be wonky af 
        this.x += (x + width / 2 - this.width / 2 - this.x) * delay;
        // this.y += (target.y + target.height / 2 - this.height / 2 - this.y) * this.followDelay;

        if (this.x < 0) {
            this.x = 0
        };
        if (this.x + this.width > this.mapWidth) {
            this.x = this.mapWidth - this.width
        };
    }
}