import { buildDotNetInitialViewPropertiesGenerated } from './initialViewProperties.gb';

export async function buildJsInitialViewProperties(dotNetObject: any): Promise<any> {
    const { buildJsInitialViewPropertiesGenerated } = await import('./initialViewProperties.gb');
    return await buildJsInitialViewPropertiesGenerated(dotNetObject);
}     

export function buildDotNetInitialViewProperties(jsObject: any): any {
    return buildDotNetInitialViewPropertiesGenerated(jsObject);
}
