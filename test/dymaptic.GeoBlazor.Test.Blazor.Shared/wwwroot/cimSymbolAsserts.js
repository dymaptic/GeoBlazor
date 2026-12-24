// Asserts what ArcGIS itself holds for a CIM symbol drawn from C#.
//
// The C# side of a CIM symbol is only half the contract: a Graphic keeps whatever Symbol object it was given
// whether or not the symbol ever reached the map. These asserts read the graphic back out of arcGisObjectRefs,
// where a symbol that arrived as CIM JSON has been autocast into a real esri/symbols/CIMSymbol, and check that
// the CIMSymbolReference payload survived the trip: its type, the symbol type inside it, the symbol layers, and
// the RGBA color array each layer carries.
import { arcGisObjectRefs } from './testRunner.js';

const MAX_ATTEMPTS = 100;
const ATTEMPT_DELAY_MS = 100;

function graphicsOf(layerId) {
    const layer = arcGisObjectRefs[layerId];
    if (!layer) {
        throw new Error(`GraphicsLayer '${layerId}' is not registered in arcGisObjectRefs`);
    }
    return layer.graphics;
}

async function waitForGraphics(layerId, expectedCount) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const graphics = graphicsOf(layerId);
        if (graphics && graphics.length >= expectedCount) {
            return graphics;
        }
        await new Promise(resolve => setTimeout(resolve, ATTEMPT_DELAY_MS));
    }

    throw new Error(`GraphicsLayer '${layerId}' never held ${expectedCount} graphics; it holds `
        + `${graphicsOf(layerId)?.length ?? 'none'}.`);
}

// Each graphic's symbol must be a CIM symbol, not the plain object the C# component serializes, and its data
// must still be a CIMSymbolReference with at least one symbol layer under it.
export async function assertLayerGraphicsCarryCimSymbols(methodName, layerId, expectedCount) {
    const graphics = await waitForGraphics(layerId, expectedCount);

    if (graphics.length !== expectedCount) {
        throw new Error(`Expected ${expectedCount} graphics on layer '${layerId}', found ${graphics.length}.`);
    }

    graphics.toArray().forEach((graphic, index) => {
        const symbol = graphic.symbol;
        if (!symbol) {
            throw new Error(`Graphic ${index} has no symbol.`);
        }
        if (symbol.declaredClass !== 'esri.symbols.CIMSymbol') {
            throw new Error(`Graphic ${index} symbol is '${symbol.declaredClass}', not esri.symbols.CIMSymbol. `
                + 'The CIM payload did not reach ArcGIS as a CIM symbol.');
        }
        if (symbol.type !== 'cim') {
            throw new Error(`Graphic ${index} symbol type is '${symbol.type}', not 'cim'.`);
        }

        const data = symbol.data;
        if (!data || data.type !== 'CIMSymbolReference') {
            throw new Error(`Graphic ${index} symbol data is '${data?.type ?? 'missing'}', `
                + "not 'CIMSymbolReference'.");
        }
        if (!data.symbol || typeof data.symbol.type !== 'string'
            || !data.symbol.type.startsWith('CIM')) {
            throw new Error(`Graphic ${index} CIMSymbolReference holds no CIM symbol: `
                + `'${data.symbol?.type ?? 'missing'}'.`);
        }
        if (!Array.isArray(data.symbol.symbolLayers) || data.symbol.symbolLayers.length === 0) {
            throw new Error(`Graphic ${index} ${data.symbol.type} holds no symbol layers.`);
        }
    });
}

// The first symbol layer's color, as CIM RGBA. A CIM color is an array of four numbers, which is also what the
// C# records write, so this is where a lost or reordered channel would show.
export async function assertFirstSymbolLayerColor(methodName, layerId, graphicIndex, expectedRgba) {
    const graphics = await waitForGraphics(layerId, graphicIndex + 1);
    const layer = graphics.at(graphicIndex)?.symbol?.data?.symbol?.symbolLayers?.[0];
    if (!layer) {
        throw new Error(`Graphic ${graphicIndex} has no first symbol layer to read a color from.`);
    }

    if (JSON.stringify(layer.color) !== JSON.stringify(expectedRgba)) {
        throw new Error(`Graphic ${graphicIndex} ${layer.type ?? 'symbol layer'} color is `
            + `'${JSON.stringify(layer.color)}', expected '${JSON.stringify(expectedRgba)}'.`);
    }
}
