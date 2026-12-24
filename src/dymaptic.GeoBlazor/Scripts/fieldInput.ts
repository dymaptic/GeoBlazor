import type FieldInput from '@arcgis/core/widgets/FeatureForm/FieldInput';
import FieldInputGenerated from './fieldInput.gb';
// override generated code in this file
export async function buildDotNetFieldInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldInputGenerated } = await import('./fieldInput.gb');
    return await buildDotNetFieldInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsFieldInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldInputGenerated } = await import('./fieldInput.gb');
    return await buildJsFieldInputGenerated(dotNetObject, layerId, viewId);
}

export default class FieldInputWrapper extends FieldInputGenerated {

    constructor(component: FieldInput) {
        super(component);
    }

}
