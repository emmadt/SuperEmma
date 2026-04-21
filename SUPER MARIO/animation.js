export const createAnimations = (game) => {

    game.anims.create({
        key: 'mario-camina',
        frames: game.anims.generateFrameNumbers(
            'mario',
            { start: 1, end: 3 }
        ),
        frameRate: 12,
        repeat: -1
    })

    game.anims.create({
        key: 'mario-quiet',
        frames: [{ key: 'mario', frame: 0 }],
        repeat: -1

    })


    game.anims.create({
        key: 'mario-bota',
        frames: [{ key: 'mario', frame: 5 }],
        repeat: -1

    })

    game.anims.create({
        key: 'mario-mort',
        frames: [{ key: 'mario', frame: 4 }],
        repeat: -1

    })


      game.anims.create({
        key: 'goomba-camina',
        frames: game.anims.generateFrameNumbers(
            'goomba',
            { start: 0, end: 1 }
        ),
        frameRate: 12,
        repeat: -1
    })

    game.anims.create({
        key: 'goomba-mort',
        frames: [{ key: 'goomba', frame: 2 }],
        repeat: -1

    })

}


 