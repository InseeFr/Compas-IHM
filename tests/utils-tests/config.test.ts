import { afterEach, describe, expect, it } from "vitest";
import { getConfig } from "utils/config";

describe("getConfig", () => {
    afterEach(() => {
        window.runtimeConfig = undefined;
    });

    it("retourne la valeur de la clé demandée", () => {
        window.runtimeConfig = { authority: "https://auth.exemple/realms/test" };
        expect(getConfig("authority")).toBe("https://auth.exemple/realms/test");
    });

    it("retourne une chaîne vide si la clé est absente", () => {
        window.runtimeConfig = { autre: "valeur" };
        expect(getConfig("authority")).toBe("");
    });

    it("retourne une chaîne vide si runtimeConfig n'est pas défini", () => {
        window.runtimeConfig = undefined;
        expect(getConfig("authority")).toBe("");
    });
});
