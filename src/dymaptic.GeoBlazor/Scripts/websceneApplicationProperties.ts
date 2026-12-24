import { buildJsWebsceneApplicationPropertiesGenerated } from './websceneApplicationProperties.gb';
import { buildDotNetWebsceneApplicationPropertiesGenerated } from './websceneApplicationProperties.gb';

export function buildJsWebsceneApplicationProperties(dotNetObject: any): any {
    return buildJsWebsceneApplicationPropertiesGenerated(dotNetObject);
}     

export function buildDotNetWebsceneApplicationProperties(jsObject: any): any {
    return buildDotNetWebsceneApplicationPropertiesGenerated(jsObject);
}
