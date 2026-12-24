import { buildDotNetParquetFilesDataGenerated } from './parquetFilesData.gb';
import { buildJsParquetFilesDataGenerated } from './parquetFilesData.gb';

export function buildDotNetParquetFilesData(jsObject: any): any {
    return buildDotNetParquetFilesDataGenerated(jsObject);
}

export function buildJsParquetFilesData(dotNetObject: any): any {
    return buildJsParquetFilesDataGenerated(dotNetObject);
}
