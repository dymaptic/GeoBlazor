// override generated code in this file
import SublayerFieldsIndexGenerated from './sublayerFieldsIndex.gb';

export default class SublayerFieldsIndexWrapper extends SublayerFieldsIndexGenerated {

    constructor(component: any) {
        super(component);
    }

}

export async function buildDotNetSublayerFieldsIndex(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSublayerFieldsIndexGenerated } = await import('./sublayerFieldsIndex.gb');
    return await buildDotNetSublayerFieldsIndexGenerated(jsObject, layerId, viewId);
}

export async function buildJsSublayerFieldsIndex(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSublayerFieldsIndexGenerated } = await import('./sublayerFieldsIndex.gb');
    return await buildJsSublayerFieldsIndexGenerated(dotNetObject, layerId, viewId);
}
