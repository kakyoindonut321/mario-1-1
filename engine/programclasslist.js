// import { bus } from "./bus.js";
import { Game } from "./game.js";
import { CompiledWall } from "./compiledwall.js";
import { RenderOrder } from "./renderorder.js";
import { UpdateObjects } from "./updateobjects.js";

import { Instance, InstanceAnimate, InstanceEnemy, InstanceItem } from '../object/instance.js';
import { Mario } from "../object/player.js";
import { Goomba } from "../object/enemy/goomba.js";
import { Koopa } from "../object/enemy/koopa.js";
import { Mushroom } from "../object/item/mushroom.js";
import { Camera } from "../object/camera.js";
import { QuestionBlock, Brick, Ice, MovingObject } from "../object/interactibleobject.js";
import { TileObject } from "../object/tileobject.js";
import { GameObject } from "../object/gameobject.js";
import { SpriteObject } from "../object/spriteobject.js";
import { Flagpole } from "../object/flagpole.js";
import { Wall } from "../object/wall.js";
import { ParallaxBackground } from "../object/parallaxbackground.js";
import { Tile } from "../object/tile.js";
import { CoinToss, BrickBreak, MarioDead, SquashedGoomba, FlippedGoomba, 
        FlagRaise, SpawnItemSprite, SmallMarioTransition, BigMarioTransition, ScoreEffect   } from "./animation.js";




export const programClassList = {
    "Instance": Instance,
    "InstanceAnimate": InstanceAnimate,
    "InstanceEnemy": InstanceEnemy,
    "InstanceItem": InstanceItem,

    "Mario": Mario,
    "Camera": Camera,
    "GameObject": GameObject,
    "SpriteObject": SpriteObject,
    "ParallaxBackground": ParallaxBackground,
    "Tile": Tile,

    "Goomba": Goomba,
    "Koopa": Koopa,
    "Mushroom": Mushroom,
        
    "QuestionBlock": QuestionBlock, 
    "Brick": Brick, 
    "TileObject": TileObject, 
    "Ice": Ice, 
    "MovingObject": MovingObject,
    "Wall": Wall,
    "Flagpole": Flagpole,

    "CoinToss": CoinToss, 
    "BrickBreak": BrickBreak, 
    "MarioDead": MarioDead, 
    "SquashedGoomba": SquashedGoomba, 
    "FlippedGoomba": FlippedGoomba,
    "FlagRaise": FlagRaise,
    "SpawnItemSprite": SpawnItemSprite, 
    "SmallMarioTransition": SmallMarioTransition, 
    "BigMarioTransition": BigMarioTransition, 
    "ScoreEffect": ScoreEffect,

    "Game": Game,
    "CompiledWall": CompiledWall,
    "RenderOrder": RenderOrder,
    "UpdateObjects": UpdateObjects,

    "Image": Image,
};