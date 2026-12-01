namespace MiMatriz {
    let tira: neopixel.Strip = null;
    let brillo = 30;

    // Inicializar matriz 8x8
    //% block="inicializar matriz 8x8 en pin %pin"
    //% block.loc.es="inicializar matriz 8x8 en pin %pin"
    //% weight=100
    export function inicializar(pin: DigitalPin): void {
        tira = neopixel.create(pin, 64, NeoPixelMode.RGB);
        tira.setBrightness(brillo);
        tira.clear();
        tira.show();
    }

    // Encender un pixel
    //% block="encender píxel X %x Y %y color %color"
    //% x.min=0 x.max=7
    //% y.min=0 y.max=7
    //% color.shadow="colorindexpicker"
    //% weight=90
    export function pixel(
        x: number,
        y: number,
        color: number
    ): void {
        if (tira == null) return;

        if (x < 0 || x > 7 || y < 0 || y > 7) return;

        let posicion = y * 8 + x;
        tira.setPixelColor(posicion, color);
    }

    // Borrar matriz
    //% block="limpiar matriz"
    //% weight=80
    export function limpiar(): void {
        if (tira == null) return;
        tira.clear();
        tira.show();
    }

    // Mostrar cambios
    //% block="mostrar cambios"
    //% weight=70
    export function mostrar(): void {
        if (tira == null) return;
        tira.show();
    }

    // Ajustar brillo
    //% block="establecer brillo %nivel"
    //% nivel.min=0 nivel.max=255
    //% weight=60
    export function establecerBrillo(nivel: number): void {
        brillo = nivel;
        if (tira == null) return;
        tira.setBrightness(brillo);
        tira.show();
    }
}