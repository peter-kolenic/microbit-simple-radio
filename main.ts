bluetooth.onUartDataReceived("R", function () {
    led.toggle(1, 0)
    basic.pause(200)
    led.toggle(1, 0)
})
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    bluetooth.uartWriteString("acc x:" + input.acceleration(Dimension.X) + " y:" + input.acceleration(Dimension.Y) + " z:" + input.acceleration(Dimension.Z) + " p:" + input.acceleration(Dimension.Strength) + " r:" + input.rotation(Rotation.Pitch) + " m:" + input.magneticForce(Dimension.X))
    led.toggle(0, 0)
})
