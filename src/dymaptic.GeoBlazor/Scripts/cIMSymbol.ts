import type CIMSymbol from '@arcgis/core/symbols/CIMSymbol';
import BaseComponent from './baseComponent';

export async function buildDotNetCIMSymbol(jsObject: any): Promise<any> {
    const { buildDotNetCIMSymbolGenerated } = await import('./cIMSymbol.gb');
    return await buildDotNetCIMSymbolGenerated(jsObject);
}

export async function buildJsCIMSymbol(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsCIMSymbolGenerated } = await import('./cIMSymbol.gb');
    return await buildJsCIMSymbolGenerated(dotNetObject, layerId, viewId);
}

/**
 * The wrapper a CIM symbol is registered under, so the component-level property path - setProperty, getProperty and
 * unwrap - reaches the live ArcGIS symbol. The generated cIMSymbol.gb.ts declares no wrapper class of its own (a CIM
 * symbol is a value, not a rendered component), so this extends BaseComponent directly; the component is what
 * CIMSymbol.SetData assigns to. Registering the bare ArcGIS object instead left that call with nothing to invoke.
 */
export default class CIMSymbolWrapper extends BaseComponent {

    constructor(component: CIMSymbol) {
        super(component);
    }
}
