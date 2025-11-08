import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

import { saveJSONSync, loadroom, saveOBJ, loadJSONSync } from "./jsoncompile.js";   
import { bus } from "./bus.js";

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = this.canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = false;

        this.start = false;
        this.levelEnd = false;
        this.loadOnce = true;
        this.score = 0;
        this.coin = 0;
        this.identifier = "Game";
        this.coinsprite = new Image();
        this.playerlives = 3;
        this.playerdeath = false;
        this.flag1 = false;
        this.flag2 = false;


        this.timer = 361 * 60;
        this.stoptimer = false;
        this.sequencePaused = false;
        this.audiobgm = null;
        this.mute = false;

        
        this.isPaused = false;
        this.fps = 60;
        this.lastFrameTime = 0;
        this.inc_frame = false;

        this.keystatereplay = [],
        this.recording = true;

        this.currentlevel = bus.leveldata.path;
    }

    update() {
        if (!this.stoptimer) {
            if (this.timer < 60) {
                bus.player.playerproperty.state = 0;
            } else if (this.timer == 90 * 60) {
                this.audiobgm.volume = 0.0;
                playSound("../sound/warning.ogg", 1.0, () => {
                    this.audiobgm.volume = 1.0;
                    this.audiobgm.playbackRate = 1.3;
                });
                this.timer -= 1;
            } else {
                this.timer -= 1;
            }
        }
    }

    hud_display(ctx) {
        ctx.font = "8px 'Press-Start-2P'"; 
        ctx.fillStyle = 'white'; 
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        // score
        unblurprint(ctx, "MARIO", amp(2), amp(1));
        unblurprint(ctx, fixed_6_digit(this.score), amp(2), amp(1) + 8);

        //coin
        this.coinsprite.src = animation_sequence([
            "../sprite/UI/coin/coin1.png",
            "../sprite/UI/coin/coin2.png",
            "../sprite/UI/coin/coin3.png",
        ], bus.globalCounter, 20, this.sequencePaused);
        ctx.drawImage(this.coinsprite, amp(5) + 8, amp(1) + 4, 8, 8);
        unblurprint(ctx, "x" + fixed_digit(this.coin, 2), amp(6), amp(1) + 8);

        //world display
        unblurprint(ctx, "LEVEL", amp(9), amp(1));
        unblurprint(ctx, bus.leveldata.name, amp(9), amp(1) + 8);

        //timer?
        unblurprint(ctx, "TIME", amp(13), amp(1));
        unblurprint(ctx, fixed_digit(parseInt(this.timer / 60), 3), amp(13) + 4, amp(1) + 8);

        //muted
        if (this.mute) unblurprint(ctx, "MUTED", amp(13), xPosR(bus.mapHeight, amp(1)));

    }
    
    init() {
        this.coinsprite = new Image();
        // this.keystatereplay = loadJSONSync("TAS.json");

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.isPaused = !this.isPaused;
                playSound("../sound/pause.ogg");
                
                if (this.audiobgm != null) {
                    if (this.isPaused) {
                        this.audiobgm.pause();
                    } else {
                        this.audiobgm.play();
                    }
                }
            }
            if (e.key === "m") {
                this.mute = !this.mute;
                if (this.audiobgm != null) {
                    this.audiobgm.volume = (this.mute) ? 0.0 : 1.0;
                } 
            } 
            if (e.key === '=') {
                this.fps = (this.fps == 1) ? 5 : this.fps + 5;
                this.fps = (this.fps > 60) ? 60 : this.fps;
                console.log(this.fps);
            } else if (e.key === '-') {
                this.fps -= 5;
                this.fps = (this.fps < 1) ? 1 : this.fps;
                console.log(this.fps);
            } else if (e.key === 'f') {
                this.inc_frame = true;
            }
            if (e.key === 'Enter') {
                if (!this.start) {
                    initsound()
                    // initsprite(this.ctx, "../randata/sprite.json", "../");
                };
                this.start = true;
            }
            if (e.key === 'l') {
                // console.log(bus.player.dx);
                bus.player.maxspeed = bus.player.maxspeed - 0.1;
            }
            // if (e.key === '[') {
            //     bus.player.playerproperty.state = 1;
            //     console.log("input from object 'game' '['");
            //     this.coin += 1;
            // } else if (e.key === ']') {
            //     bus.player.playerproperty.state = 2;
            //     console.log("input from object 'game' ']'");
            //     this.coin += 1;
            // }
            if (this.start) {
                bus.keyState[e.key] = true;
            }
        });

        window.addEventListener('keyup', (e) => {
            if (this.start) {
                bus.keyState[e.key] = false;
            }
        });

    }

    gameloop(timestamp) {
        const fpsInterval = 1000 / this.fps;
        const elapsed = timestamp - this.lastFrameTime;

        const oneframe = (this.isPaused) ? this.inc_frame : false; 

        if (this.playerdeath || this.levelEnd) {
            this.start = false;
        }

        if (!this.start) {
            requestAnimationFrame(this.menuloop.bind(this));
            return;
        }
        
        if (this.isPaused) {
            unblurprint(this.ctx, "paused", amp(6) + 8, bus.mapHeight / 2);
        }

        if (elapsed >= fpsInterval && !this.isPaused || oneframe) {
            this.inc_frame = false;
            this.lastFrameTime = timestamp - (elapsed % fpsInterval);

            this.ctx.clearRect(0, 0, bus.screenWidth, bus.screenHeight);
            
            // bus.keyState = this.keystatereplay[bus.globalCounter];
            bus.updateObjects.update();
            // if (this.recording) {
            //     if (bus.globalCounter < 2000) {
            //         console.log(bus.globalCounter);
            //         this.keystatereplay.push(structuredClone(bus.keyState));
            //     } else {
            //         saveOBJ(this.keystatereplay, "TAS.json");
            //         this.recording = false;
            //     }
            // }
            
            // bus.camera.follow(bus.player);
            this.ctx.save();
            this.ctx.translate(-bus.camera.x, 0);
            // objects draw here ---------------------------------
            
            // backround sky
            this.ctx.fillStyle = bus.bgcolor;
            this.ctx.fillRect(0, 0, bus.mapWidth, bus.mapHeight);
            

            bus.orderedRender.draw(this.ctx);
            
            // shaded
            // this.ctx.fillStyle = "#ffff00bb";
            // this.ctx.fillRect(0, 0, bus.mapWidth, bus.mapHeight);

            // // GRID
            // drawGrid(this.ctx, bus.mapWidth, bus.mapHeight, 16);
            // // RULER----------
            // this.ctx.font = "8px 'Press-Start-2P'"; 
            // this.ctx.fillStyle = 'white'; 
            // for (let h = 0; h < (bus.mapWidth / 16); h++) {
            //     let altheight = (h % 2 == 0) ? amp(1) : 0; 
            //     this.ctx.fillText(h, amp(h) + 4, (amp(3) - 8) + altheight);
            // }
            this.ctx.restore();

            this.update();
            this.hud_display(this.ctx);

            bus.globalCounter += 1;

        }

        requestAnimationFrame(this.gameloop.bind(this));
    }

    menuloop(timestamp) {
        const fpsInterval = 1000 / this.fps;
        const elapsed = timestamp - this.lastFrameTime;

        if (this.levelEnd) {
            this.clearValues();
            loadroom("./room/1-1.json");
            this.start = false;
        }

        if (this.playerlives < 1) {
            if (!this.flag2) {
                // this.audiobgm.volume = 0.0;
                playSound("../sound/gameover.ogg");
                this.flag2 = true;
            }

            this.ctx.fillStyle = "black";
            this.ctx.fillRect(0, 0, bus.mapWidth, bus.mapHeight);

            this.ctx.font = "8px 'Press-Start-2P'";
            this.ctx.fillStyle = "white";
            unblurprint(this.ctx, "GAME OVER", amp(6), bus.mapHeight / 2);
            return;
        }


        if (this.playerdeath) {
            this.ctx.fillStyle = "black";
            this.ctx.fillRect(0, 0, bus.mapWidth, bus.mapHeight);

            this.ctx.font = "8px 'Press-Start-2P'";
            this.ctx.fillStyle = "white";
            unblurprint(this.ctx, "YOU DIED", amp(6), bus.mapHeight / 2);
            unblurprint(this.ctx, "LIVES: x" + (this.playerlives ), amp(6), (bus.mapHeight / 2) + amp(1));

            if (!this.flag1) {
                this.flag1 = true;
                this.rebuild();
                setTimeout(() => {
                    this.flag1 = false;
                    this.start = true;              
                    this.playerdeath = false;
                    this.playerlives -= 1;
                    requestAnimationFrame(this.gameloop.bind(this));
                    this.audiobgm = new Audio(bus.leveldata.bgm);
                    this.audiobgm.loop = true;
                    this.audiobgm.play().catch(error => console.error("Error playing sound:", error));
                    return;  
                }, 2000);
                cancelAnimationFrame(this.menuloop.bind(this));
                return;
            }
        }


        if (elapsed >= fpsInterval) {
            this.lastFrameTime = timestamp - (elapsed % fpsInterval);
            this.ctx.clearRect(0, 0, bus.screenWidth, bus.screenHeight);
            
            this.ctx.fillStyle = "blue";
            this.ctx.fillRect(0, 0, bus.mapWidth, bus.mapHeight);

            this.ctx.font = "8px 'Press-Start-2P'";
            this.ctx.fillStyle = "white";

            unblurprint(this.ctx, "ENTER TO START", amp(4) + 8, bus.mapHeight / 2); 

            if (this.start) {
                this.levelEnd = false;
                loadroom("./room/1-1.json", () => {
                    setTimeout(() => {
                        this.timer = 361 * 60;
                        this.stoptimer = false;
                        this.currentlevel = bus.leveldata.path;  
                        requestAnimationFrame(this.gameloop.bind(this));
                        this.audiobgm = new Audio(bus.leveldata.bgm);
                        this.audiobgm.loop = true;
                        this.audiobgm.play().catch(error => console.error("Error playing sound:", error));
                        // this.audiobgm.volume = 0.0;
                    }, 1000);
                });
                
                this.ctx.fillStyle = "black";
                this.ctx.fillRect(0, 0, bus.mapWidth, bus.mapHeight);

                this.ctx.font = "8px 'Press-Start-2P'";
                this.ctx.fillStyle = "white";

                this.ctx.fillText("LOADING", amp(6), bus.mapHeight / 2);

                // sleep(1000);
                // gameloop();

                cancelAnimationFrame(this.menuloop.bind(this));
                return;
            }
        }

        requestAnimationFrame(this.menuloop.bind(this));
    }


    endbgm() {
        this.audiobgm.pause();
        this.audiobgm.currentTime = 0;
        this.audiobgm = null;          
    }

    rebuild() {
        this.clearValues();

        // bus.player = new bus.classlist['Mario'](amp(9), xPosR(bus.mapHeight, amp(3)), 16, 16, '#0095DD', 11);
        loadroom(this.currentlevel);
    }

    clearValues() {
        this.score = 0;
        this.coin = 0;
        this.identifier = "Game";
        this.coinsprite = new Image();
        this.timer = 361 * 60;
        this.stoptimer = false;
        this.audiobgm = null;
        this.mute = false;
    }
}