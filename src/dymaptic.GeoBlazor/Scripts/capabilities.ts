import {removeCircularReferences} from './geoBlazor';

export async function buildJsCapabilities(_dotNetObject: any): Promise<any> {
    // NOT USED, PLACEHOLDER
}     

export async function buildDotNetCapabilities(jsObject: any): Promise<any> {
    return removeCircularReferences(jsObject);
}
