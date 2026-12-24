import { buildDotNetWaitForJobOptionsGenerated } from './waitForJobOptions.gb';

export function buildDotNetWaitForJobOptions(jsObject: any): any {
    return buildDotNetWaitForJobOptionsGenerated(jsObject);
}

export async function buildJsWaitForJobOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWaitForJobOptionsGenerated } = await import('./waitForJobOptions.gb');
    return await buildJsWaitForJobOptionsGenerated(dotNetObject, layerId, viewId);
}
