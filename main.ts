/**
 * Music from built-in speaker, 2x Neopixel(WS2812) on P1 & P2, continuous servo on P0
 * 
 * - While A_phrase is playing -> Motor clockwise
 * 
 * - While B_phrase is playing -> Motor counterclockwise
 */
// ----- Music phrases -----
function B_phrase () {
    playNote(587, BeatFraction.Quarter)
playNote(698, BeatFraction.Eighth)
playNote(880, BeatFraction.Quarter)
playNote(784, BeatFraction.Eighth)
playNote(698, BeatFraction.Eighth)
playNote(659, BeatFraction.Quarter)
playNote(659, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(659, BeatFraction.Eighth)
playNote(587, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(494, BeatFraction.Quarter)
playNote(494, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(587, BeatFraction.Quarter)
playNote(659, BeatFraction.Quarter)
playNote(523, BeatFraction.Quarter)
playNote(440, BeatFraction.Quarter)
playNote(440, BeatFraction.Half)
basic.pause(120)
}
function A_phrase () {
    playNote(659, BeatFraction.Quarter)
playNote(494, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(587, BeatFraction.Quarter)
playNote(523, BeatFraction.Eighth)
playNote(494, BeatFraction.Eighth)
playNote(440, BeatFraction.Quarter)
playNote(440, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(659, BeatFraction.Quarter)
playNote(587, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(494, BeatFraction.Quarter)
playNote(494, BeatFraction.Eighth)
playNote(523, BeatFraction.Eighth)
playNote(587, BeatFraction.Quarter)
playNote(659, BeatFraction.Quarter)
playNote(523, BeatFraction.Quarter)
playNote(440, BeatFraction.Quarter)
playNote(440, BeatFraction.Half)
basic.pause(120)
}
basic.showIcon(IconNames.Happy)
// ----- NeoPixel strips -----
// P1: first strip (8 LEDs)
// P2: second strip (8 LEDs)
let strip1 = neopixel.create(DigitalPin.P1, 8, NeoPixelMode.RGB)
let strip2 = neopixel.create(DigitalPin.P2, 8, NeoPixelMode.RGB)
strip1.setBrightness(20)
strip2.setBrightness(20)
strip1.showRainbow(1, 360)
strip2.showRainbow(1, 360)
// ----- Built-in speaker (Micro:bit V2) -----
// Safe on V1 (ignored), enables V2 speaker
music.setBuiltInSpeakerEnabled(true)
// ----- Continuous rotation servo on P0 -----
// 90 = stop, >90 = one direction (usually CW), <90 = the other (usually CCW)
let SERVO_STOP = 90
let SERVO_CW = 130
let SERVO_CCW = 50
function playNote(note: number, dur: BeatFraction) {
    music.playTone(note, music.beat(dur))
}
music.setTempo(40)
// ----- LED animations (run forever) -----
basic.forever(function () {
    basic.showIcon(IconNames.EighthNote)
    strip1.rotate(1)
    strip1.show()
    strip2.rotate(1)
    strip2.show()
    basic.pause(100)
})
// ----- Music + motor control loop (runs in background) -----
control.inBackground(function () {
    while (true) {
        // A phrase: motor CW
        pins.servoWritePin(AnalogPin.P0, SERVO_CW)
        A_phrase()
        // B phrase: motor CCW
        pins.servoWritePin(AnalogPin.P0, SERVO_CCW)
        B_phrase()
        // (optional) stop briefly between phrases
        pins.servoWritePin(AnalogPin.P0, SERVO_STOP)
        basic.pause(100)
    }
})
