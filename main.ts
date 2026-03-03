radio.onReceivedValue(function (name, value) {
    basic.showLeds(`
        . # . # .
        # . # . #
        . # . # .
        # . # . #
        . # . # .
        `)
    for (let index = 0; index < input.lightLevel(); index++) {
        music.play(music.stringPlayable("C5 B A G F G E C5 ", 120), music.PlaybackMode.UntilDone)
    }
    led.unplot(3, 1)
})
