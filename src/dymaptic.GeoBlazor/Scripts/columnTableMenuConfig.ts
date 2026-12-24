import { buildDotNetColumnTableMenuConfigGenerated } from './columnTableMenuConfig.gb';

export function buildDotNetColumnTableMenuConfig(jsObject: any): any {
    return buildDotNetColumnTableMenuConfigGenerated(jsObject);
}

export async function buildJsColumnTableMenuConfig(dotNetObject: any): Promise<any> {
    const { buildJsColumnTableMenuConfigGenerated } = await import('./columnTableMenuConfig.gb');
    return await buildJsColumnTableMenuConfigGenerated(dotNetObject);
}
