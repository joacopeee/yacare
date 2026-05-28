basic.forever(function () {
    while (Butia.obstacleDistance(Butia.J5) <= 20 && Butia.obstacleDistance(Butia.J5) > 10) {
        if (Butia.readLightSensor(Butia.J2) >= 20 && Butia.readLightSensor(Butia.J2) <= 50) {
            Butia.moveBackward(100, 1000)
        } else {
            Butia.moveBackward(85, 1000)
        }
    }
    while (Butia.obstacleDistance(Butia.J1) < 10) {
        if (Butia.readLightSensor(Butia.J2) >= 20 && Butia.readLightSensor(Butia.J2) <= 50) {
            Butia.turn(TurnDirection.Right, 70, 600)
        } else {
            Butia.turn(TurnDirection.Right, 50, 1000)
        }
    }
    while (Butia.obstacleDistance(Butia.J4) < 10) {
        if (Butia.readLightSensor(Butia.J2) >= 20 && Butia.readLightSensor(Butia.J2) <= 50) {
            Butia.turn(TurnDirection.Left, 70, 600)
        } else {
            Butia.turn(TurnDirection.Left, 50, 1000)
        }
    }
})
