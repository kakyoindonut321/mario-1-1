import { RenderOrder } from "./renderorder.js";
import { UpdateObjects } from "./updateobjects.js";
// import { CompiledWall } from "./compiledwall.js";

export const bus = {
    leveldata: {
        id: null,
        path: null,
        name: null,
        bgm: null,
    },
    mapWidth: 3584,
    mapHeight: 240,
    screenWidth: 256,
    screenHeight: 240,
    keyState: {},
    game: Object,
    compiledWall: null,
    updateObjects: new UpdateObjects(),
    movingPlatform: false,
    globalCounter: 0,
    player: Object,
    camera: Object,
    //entity are objects that can move around AND interact with player, if it only moves it's a MovingObject
    entity: [],
    orderedRender: new RenderOrder(100),
    bgcolor: "",
    objinit: {
        player: null,
        entity: [],
        wall: [],
        pureSprite: [],
    },
    levelloaded: false,
    classlist: Object,
};