import { buildDotNetArcadeExecutorGenerated } from './arcadeExecutor.gb';

export function buildDotNetArcadeExecutor(jsObject: any): any {
    return buildDotNetArcadeExecutorGenerated(jsObject);
}

export async function buildJsArcadeExecutor(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsArcadeExecutorGenerated } = await import('./arcadeExecutor.gb');
    return await buildJsArcadeExecutorGenerated(dotNetObject, layerId, viewId);
}
