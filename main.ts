/*
Ide:
Du spiller som en undervannsdrone som skal rense havet for søppel.
Reinene som faller fra båtene må plukkes opp før de treffer havbunn eller fiskene. (-1 liv hvis ikke)
Ikke treff fiskene. Ellers (-1 liv hvis ikke)
Plukk opp søppelet som flyter i vannet også. (hvis ikke kommer det en konvekvens, evt. en bonus hvis man tar de)

Spillet er ikke ferdig. Konseptet kan også endres.

Det andre spillet - Floppy Fish - er "ferdig", men små endringer kan gjøres
*/

namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 320;
    export const ARCADE_SCREEN_HEIGHT = 240;
}

namespace SpriteKind {
    export const Boat = SpriteKind.create()
    export const Net = SpriteKind.create()
    export const Fish = SpriteKind.create()
    export const Trash = SpriteKind.create()
}

cabinet.start({ title: "Cleaning Drone", howToPlay: "Rydd havet for søppel og unngå fiskene!" })

let playerSprite = sprites.create(img`ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff
ffffffffffffffffffff`, SpriteKind.Player)

// initial setup
controller.moveSprite(playerSprite)
playerSprite.setStayInScreen(true)
scene.setBackgroundImage(assets.image`background`)
info.setLife(5)
info.onLifeZero(() => cabinet.gameOver(info.score()))
info.setScore(0)

// when fish is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Fish, function (player, fish) {
    sprites.destroy(fish, effects.disintegrate, 100)
    scene.cameraShake(4, 200)
    info.changeLifeBy(-1)
})

// when trash is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Trash, function (player, trash) {
    sprites.destroy(trash)
    info.changeScoreBy(10)
})

// when net is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Net, function (player, net) {
    sprites.destroy(net)
    info.changeScoreBy(30)
})

// spawn net
sprites.onCreated(SpriteKind.Boat, function(boat) {
    setTimeout(() => {
        let net = sprites.createProjectileFromSprite(assets.image`net`, boat, 0, 30)
        net.setKind(SpriteKind.Net)
    }, randint(1200, 11050))
})

// spawn boat
game.onUpdateInterval(3000, function() {
    let boat = sprites.create(assets.image`boat`, SpriteKind.Boat)

    boat.setPosition(-20, 61)
    boat.setVelocity(30, 0)
})

// spawn fish
game.onUpdateInterval(700, function() {
    let fish = sprites.createProjectileFromSide(assets.image`fish_01`, -50, 0)

    fish.x = 320
    fish.y = randint(90,230)
    fish.setKind(SpriteKind.Fish)
})

// spawn trash
game.onUpdateInterval(1000, function () {
    let trash = sprites.createProjectileFromSide(assets.image`trash_01`, -50, 0)

    trash.x = 320
    trash.y = randint(90, 230)
    trash.setKind(SpriteKind.Trash)
})

game.onUpdate(function() {
    if (playerSprite.y < 85) {
        playerSprite.y = 85
    }
    
    // when net hits bottom
    for (let net of sprites.allOfKind(SpriteKind.Net)) {
        if (net.y >= 240 - net.height / 2) {
            sprites.destroy(net, effects.disintegrate, 100)
            scene.cameraShake(4, 200)
            info.changeLifeBy(-1)
        }
    }
})