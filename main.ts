cabinet.start({ title: "Fishing boat", howToPlay: "Skyt steinene!" })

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

namespace SpriteKind {
    export const Boat = SpriteKind.create()
    export const Net = SpriteKind.create()
    export const Fish = SpriteKind.create()
    export const Trash = SpriteKind.create()
}

controller.moveSprite(playerSprite)
playerSprite.setStayInScreen(true)
scene.setBackgroundImage(assets.image`background`)
info.setLife(5)
info.onLifeZero(() => cabinet.gameOver(info.score()))

// when fish is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Fish, function (player, fish) {
    sprites.destroy(fish, effects.disintegrate, 100)
    scene.cameraShake(2, 200)
    info.changeLifeBy(-1)
})

// when trash is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Trash, function (player, trash) {
    sprites.destroy(trash)
})

// when net is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Net, function (player, net) {
    sprites.destroy(net)
})

// spawn net
sprites.onCreated(SpriteKind.Boat, function(boat) {
    setTimeout(() => {
        let net = sprites.createProjectileFromSprite(assets.image`net`, boat, 0, 30)
        net.setKind(SpriteKind.Net)
    }, randint(1200, 5700))
})

// spawn boat
game.onUpdateInterval(3000, function() {
    let boat = sprites.create(assets.image`boat`, SpriteKind.Boat)

    boat.setPosition(-20, 27)
    boat.setVelocity(30, 0)
})

// spawn fish
game.onUpdateInterval(700, function() {
    let fish = sprites.createProjectileFromSide(assets.image`fish_01`, -50, 0)

    fish.x = 160
    fish.y = randint(50,110)
    fish.setKind(SpriteKind.Fish)
})

// spawn trash
game.onUpdateInterval(1000, function () {
    let trash = sprites.createProjectileFromSide(assets.image`trash_01`, -50, 0)

    trash.x = 160
    trash.y = randint(50, 110)
    trash.setKind(SpriteKind.Trash)
})

game.onUpdate(function() {
   
})