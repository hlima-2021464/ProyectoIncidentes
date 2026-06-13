import * as fs from "fs";

const ARCHIVO = "database.json";

export function leerDatos(): any[] {

    try {

        if (!fs.existsSync(ARCHIVO)) {

            fs.writeFileSync(
                ARCHIVO,
                "[]"
            );

        }

        const contenido =
            fs.readFileSync(
                ARCHIVO,
                "utf8"
            );

        return JSON.parse(
            contenido
        );

    } catch {

        return [];

    }

}

export function guardarDatos(
    datos: any[]
): void {

    fs.writeFileSync(
        ARCHIVO,
        JSON.stringify(
            datos,
            null,
            4
        )
    );

}