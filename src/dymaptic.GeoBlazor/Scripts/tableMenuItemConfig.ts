import { buildDotNetTableMenuItemConfigGenerated } from './tableMenuItemConfig.gb';

export function buildDotNetTableMenuItemConfig(jsObject: any): any {
    return buildDotNetTableMenuItemConfigGenerated(jsObject);
}

export async function buildJsTableMenuItemConfig(dotNetObject: any): Promise<any> {
    const { buildJsTableMenuItemConfigGenerated } = await import('./tableMenuItemConfig.gb');
    return await buildJsTableMenuItemConfigGenerated(dotNetObject);
}
