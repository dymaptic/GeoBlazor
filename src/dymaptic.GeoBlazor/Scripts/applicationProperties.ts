import { buildDotNetApplicationPropertiesGenerated } from './applicationProperties.gb';
import { buildJsApplicationPropertiesGenerated } from './applicationProperties.gb';

export function buildJsApplicationProperties(dotNetObject: any): any {
    return buildJsApplicationPropertiesGenerated(dotNetObject);
}     

export function buildDotNetApplicationProperties(jsObject: any): any {
    return buildDotNetApplicationPropertiesGenerated(jsObject);
}
