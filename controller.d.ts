//% groups=['Keyboard', 'Events', 'deviceVersion']
declare namespace controller {
    //% shim=control::internalOnEvent block="on event %value %id "
    //% group=Events
    function onEvent(value: number, id: number, handler: () => void, flags?: number): void
    //% shim=control::raiseEvent block="raise event %value %id"
    //% group=Events
    function raiseEvent(value: number, id: number): void
    //% shim=control::deviceDalVersion block="device dal version %value %id"
    //% weight=80
    //% group=deviceVersion
    function deviceDalVersion(): string
     //% shim=Keyboard::isSystemKeyboardSupported block="is system keyboard supported"
    //% group=Keyboard
    function isSystemKeyboardSupported(): boolean
    //% shim=control::waitForEvent block="wait for event %src %value"
    //% weight=90
    //% group=Events
    function waitForEvent(src: number, value: number): void
}

