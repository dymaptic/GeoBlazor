import { buildJsImageAngleResultGenerated } from './imageAngleResult.gb';
import { buildDotNetImageAngleResultGenerated } from './imageAngleResult.gb';

export function buildDotNetImageAngleResult(jsObject: any): any {
    return buildDotNetImageAngleResultGenerated(jsObject);
}

export function buildJsImageAngleResult(dotNetObject: any): any {
    return buildJsImageAngleResultGenerated(dotNetObject);
}
