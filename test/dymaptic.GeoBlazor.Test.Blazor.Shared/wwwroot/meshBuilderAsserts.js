import {arcGisObjectRefs, Core} from "./testRunner.js";

// Reads the live ArcGIS mesh support objects the setters were supposed to mutate, plus whether each builder
// registered its object under the GeoBlazor id getJsComponent reads. Polling waits for the asynchronous add.
export async function readMeshSupportState(layerId, componentId, vertexAttributesId, textureId) {
    const {jsObjectRefs} = Core;

    let geometry = null;
    for (let attempt = 0; attempt < 100; attempt++) {
        const layer = arcGisObjectRefs[layerId];
        geometry = layer?.graphics?.getItemAt?.(0)?.geometry ?? layer?.graphics?.[0]?.geometry ?? null;

        if (geometry?.components?.length) {
            break;
        }

        await new Promise(resolve => setTimeout(resolve, 100));
    }

    const component = geometry?.components?.getItemAt?.(0) ?? geometry?.components?.[0] ?? null;
    const vertexAttributes = geometry?.vertexAttributes ?? null;
    const texture = component?.material?.colorTexture ?? null;
    const registeredVertexAttributes = jsObjectRefs[vertexAttributesId] ?? null;
    const registeredTexture = jsObjectRefs[textureId] ?? null;

    return JSON.stringify({
        geometryType: geometry?.type ?? null,
        componentName: component?.name ?? null,
        vertexAttributesUv: vertexAttributes?.uv == null ? null : Array.from(vertexAttributes.uv),
        textureUrl: texture?.url ?? null,
        registeredVertexAttributesUv: registeredVertexAttributes?.uv == null
            ? null
            : Array.from(registeredVertexAttributes.uv),
        registeredTextureUrl: registeredTexture?.url ?? null,
        vertexAttributesSame: vertexAttributes === registeredVertexAttributes,
        textureSame: texture === registeredTexture,
        componentRegistered: !!jsObjectRefs[componentId],
        vertexAttributesRegistered: !!registeredVertexAttributes,
        textureRegistered: !!registeredTexture
    });
}
