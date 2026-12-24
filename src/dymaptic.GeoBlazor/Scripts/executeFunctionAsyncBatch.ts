import { buildDotNetExecuteFunctionAsyncBatchGenerated } from './executeFunctionAsyncBatch.gb';

export function buildDotNetExecuteFunctionAsyncBatch(jsObject: any): any {
    return buildDotNetExecuteFunctionAsyncBatchGenerated(jsObject);
}

export async function buildJsExecuteFunctionAsyncBatch(dotNetObject: any): Promise<any> {
    const { buildJsExecuteFunctionAsyncBatchGenerated } = await import('./executeFunctionAsyncBatch.gb');
    return await buildJsExecuteFunctionAsyncBatchGenerated(dotNetObject);
}
