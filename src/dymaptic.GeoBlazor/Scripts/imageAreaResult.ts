import { buildJsImageAreaResultGenerated } from './imageAreaResult.gb';
import { buildDotNetImageAreaResultGenerated } from './imageAreaResult.gb';

export function buildDotNetImageAreaResult(jsObject: any): any {
    return buildDotNetImageAreaResultGenerated(jsObject);
}

export function buildJsImageAreaResult(dotNetObject: any): any {
    return buildJsImageAreaResultGenerated(dotNetObject);
}
