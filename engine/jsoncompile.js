import * as exports_function from '../script/functions.js';
Object.entries(exports_function).forEach(([name, exported]) => window[name] = exported);

// import { programClassList } from "../engine/programclasslist.js";
import { bus } from "../engine/bus.js";


export function classConverter(obj) {
    if(obj.identifier) {
        const newObj = Object.assign(new bus.classlist[obj.identifier](), obj);
        if (newObj.hasOwnProperty('sprite')) {
            newObj.sprite = new Image();
            newObj.sprite.src = newObj.src;
        }
        if(hasInheritedMethod(newObj, "init")) {
            newObj.init();
        }
        return newObj;
    } else {
        console.log("WARNING: no identifier");
        return obj;
    }
}

export function loadJSONSync(url) {
    const request = new XMLHttpRequest();
    request.open('GET', url, false); // 'false' makes it synchronous
    request.send(null);

    if (request.status === 200) {
        return JSON.parse(request.responseText);
    } else {
        throw new Error(`HTTP error! status: ${request.status}`);
    }
}


export function saveJSONSync(jsonObject, filename) {
    jsonObject.compiledWall.empty();
    jsonObject.orderedRender.empty();
    jsonObject.updateObjects.empty();
    const jsonString = JSON.stringify(jsonObject, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

export function saveOBJ(jsonObject, filename) {
    const jsonString = JSON.stringify(jsonObject, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

export function loadroom(url, callback = () => {}){
    const data = loadJSONSync(url);
    // initialization stage
    
    data.compiledWall = classConverter(data.compiledWall);
    data.orderedRender = classConverter(data.orderedRender);
    data.updateObjects = classConverter(data.updateObjects);
    data.compiledWall.empty();
    data.orderedRender.empty();
    data.updateObjects.empty();
    
    for (let i = 0; i < data.objinit.wall.length; i++) {
        data.objinit.wall[i] = classConverter(data.objinit.wall[i]);
    }
    
    for (let i = 0; i < data.entity.length; i++) {
        data.objinit.entity[i] = classConverter(data.objinit.entity[i]);
    }
    
    data.player = classConverter(data.objinit.player);
    data.camera = classConverter(data.camera);
    data.entity = data.objinit.entity;
    
    
    const blockInteractible = [];
    data.objinit.wall.forEach(obj => {
        if (obj.hasOwnProperty("interactible")) {
            blockInteractible.push(obj);
        }
    });
    

    for (let i = 0; i < data.objinit.pureSprite.length; i++) {
        data.objinit.pureSprite[i] = classConverter(data.objinit.pureSprite[i]);
    }

    //   console.log(data.objinit.pureSprite.length);
    
    //insertion stage
    data.compiledWall.bulkinsert(data.objinit.wall);
    
    
    const playerInteractible = [...blockInteractible, ...data.entity, data.player];
    data.updateObjects.bulkinsert(playerInteractible);
    
    data.compiledWall.compiledwall.forEach(eachcolumn => {
        data.orderedRender.bulkinsert(eachcolumn);
    });
    
    data.orderedRender.bulkinsert(data.entity);
    data.orderedRender.insert(data.player);
    data.orderedRender.bulkinsert(data.objinit.pureSprite);
    
    // bus insertion stage
    bus.leveldata = data.leveldata;
    bus.levelloaded = true;
    bus.mapWidth = data.mapWidth;
    bus.mapHeight = data.mapHeight;
    bus.compiledWall = data.compiledWall;
    bus.player = data.player;
    bus.camera = data.camera;
    bus.entity = data.entity;
    bus.orderedRender = data.orderedRender;
    bus.updateObjects = data.updateObjects;
    bus.bgcolor = data.bgcolor;

    callback();
}


export function initsprite(ctx, spritejson, relativity = "./") {
    const sprites = loadJSONSync(spritejson);
    const img = new Image();
    
    sprites.forEach(spr => {
        img.src = relativity + spr.path;
        ctx.drawImage(img, 0, 0, spr.width, spr.height);
    });
}

// export function reloadroom(){
//     //   const data = loadJSONSync(bus);
//     // initialization stage
    
//     bus.compiledWall = classConverter(bus.compiledWall);
//     bus.orderedRender = classConverter(bus.orderedRender);
//     bus.updateObjects = classConverter(bus.updateObjects);
//     bus.compiledWall.empty();
//     bus.orderedRender.empty();
//     bus.updateObjects.empty();
    
//     for (let i = 0; i < bus.objinit.wall.length; i++) { 
//         bus.objinit.wall[i] = classConverter(bus.objinit.wall[i]);
//     }
    
//     for (let i = 0; i < bus.entity.length; i++) {
//         bus.objinit.entity[i] = classConverter(bus.objinit.entity[i]);
//     }
    
//     bus.player = classConverter(bus.objinit.player);
//     bus.camera = classConverter(bus.camera);
//     bus.entity = bus.objinit.entity;
    
    
//     const blockInteractible = [];
//     bus.objinit.wall.forEach(obj => {
//         if (obj.hasOwnProperty("interactible")) {
//             blockInteractible.push(obj);
//         }
//     });
    


//     for (let i = 0; i < bus.objinit.pureSprite.length; i++) {
//         bus.objinit.pureSprite[i] = classConverter(bus.objinit.pureSprite[i]);
//     }

//     //insertion stage
//     bus.compiledWall.bulkinsert(bus.objinit.wall);
    
    
//     const playerInteractible = [...blockInteractible, ...bus.entity, bus.player];
//     bus.updateObjects.bulkinsert(playerInteractible);
    
//     bus.compiledWall.compiledwall.forEach(eachcolumn => {
//         bus.orderedRender.bulkinsert(eachcolumn);
//     });
    
//     bus.orderedRender.bulkinsert(bus.entity);
//     bus.orderedRender.insert(bus.player);
//     bus.orderedRender.bulkinsert(bus.objinit.pureSprite);
    
//     // bus insertion stage
//     //   bus.mapWidth = bus.mapWidth;
//     //   bus.mapHeight = bus.mapHeight;
//     //   bus.compiledWall = bus.compiledWall;
//     //   bus.player = bus.player;
//     //   bus.camera = bus.camera;
//     //   bus.entity = bus.entity;
//     //   bus.orderedRender = bus.orderedRender;
//     //   bus.updateObjects = bus.updateObjects;
//     //   bus.bgcolor = bus.bgcolor;
// }