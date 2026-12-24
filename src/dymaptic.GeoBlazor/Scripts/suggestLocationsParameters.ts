import { buildDotNetSuggestLocationsParametersGenerated } from './suggestLocationsParameters.gb';
import { buildJsSuggestLocationsParametersGenerated } from './suggestLocationsParameters.gb';

export function buildDotNetSuggestLocationsParameters(jsObject: any): any {
    return buildDotNetSuggestLocationsParametersGenerated(jsObject);
}

export function buildJsSuggestLocationsParameters(dotNetObject: any): any {
    return buildJsSuggestLocationsParametersGenerated(dotNetObject);
}
