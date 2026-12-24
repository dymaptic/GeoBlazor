import { buildJsSynthesizeAssociationGeometriesParametersGenerated } from './synthesizeAssociationGeometriesParameters.gb';
import { buildDotNetSynthesizeAssociationGeometriesParametersGenerated } from './synthesizeAssociationGeometriesParameters.gb';

export function buildDotNetSynthesizeAssociationGeometriesParameters(jsObject: any): any {
    return buildDotNetSynthesizeAssociationGeometriesParametersGenerated(jsObject);
}

export function buildJsSynthesizeAssociationGeometriesParameters(dotNetObject: any): any {
    return buildJsSynthesizeAssociationGeometriesParametersGenerated(dotNetObject);
}
