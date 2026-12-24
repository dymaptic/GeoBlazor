// Helpers for asserting that a change made on the JavaScript side reaches C# through a readback. Changing the value
// from C# would not prove anything: `Graphic.SetAttribute` writes the C# dictionary first, so a later read could be
// ignored and the assertion would still pass.
import { Core } from "./testRunner.js";

function graphicFor(methodName, graphicId) {
    const graphic = Core.arcGisObjectRefs[graphicId];

    if (graphic === undefined || graphic === null) {
        throw new Error(`[${methodName}] no ArcGIS graphic is registered as ${graphicId}`);
    }

    return graphic;
}

// Sets one attribute on the ArcGIS graphic itself, leaving the C# copy untouched until a readback runs.
export function setGraphicAttributeInJavaScript(methodName, graphicId, key, value) {
    const graphic = graphicFor(methodName, graphicId);
    graphic.attributes[key] = value;
    graphic.setAttribute(key, value);
}
