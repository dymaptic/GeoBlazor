import { buildDotNetImageIdentifyResultPropertiesGenerated } from './imageIdentifyResultProperties.gb';
import { buildJsImageIdentifyResultPropertiesGenerated } from './imageIdentifyResultProperties.gb';

export function buildDotNetImageIdentifyResultProperties(jsObject: any): any {
    return buildDotNetImageIdentifyResultPropertiesGenerated(jsObject);
}

export function buildJsImageIdentifyResultProperties(dotNetObject: any): any {
    return buildJsImageIdentifyResultPropertiesGenerated(dotNetObject);
}
