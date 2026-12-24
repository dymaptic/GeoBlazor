import { buildDotNetSlideEnvironmentGenerated } from './slideEnvironment.gb';
import { buildJsSlideEnvironmentGenerated } from './slideEnvironment.gb';
export function buildDotNetSlideEnvironment(jsObject: any): any {
    return buildDotNetSlideEnvironmentGenerated(jsObject);
}

export function buildJsSlideEnvironment(dotNetObject: any): any {
    return buildJsSlideEnvironmentGenerated(dotNetObject);
}
