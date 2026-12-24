// .NET sends a graphic's attributes as {key, value, valueType} records, the value as text. valueType is one of:
// - the .NET type name, from AttributesDictionary's JSON converter (System.Int16, System.DateTime, ...),
// - "oid" or "oid-text" for an ObjectId, from its protobuf records ("long"/"string" are legacy labels),
// - an ArcGIS field type (oid, small-integer, date, esriFieldTypeInteger, ...), when JavaScript labelled the value.
// Each value has to reach ArcGIS as the JavaScript type its field holds. A FeatureForm given a number field as text,
// a date as an ISO string, or a null as "" treats every such field as edited and keeps correcting it.
// No imports from geoBlazor.ts, so this module loads under the Node test runner.

const numericTypes: Set<string> = new Set([
    // .NET, after the "System." prefix is dropped
    'byte', 'sbyte', 'int16', 'uint16', 'int32', 'uint32', 'int64', 'uint64', 'single', 'double', 'decimal',
    // C# keywords and the ObjectId protobuf label
    'short', 'ushort', 'int', 'uint', 'long', 'ulong', 'float',
    // JavaScript
    'number', '[object number]',
    // ArcGIS field types
    'oid', 'small-integer', 'integer', 'big-integer',
    'esrifieldtypeoid', 'esrifieldtypesmallinteger', 'esrifieldtypeinteger', 'esrifieldtypebiginteger',
    'esrifieldtypesingle', 'esrifieldtypedouble'
]);

// Fields ArcGIS stores as epoch milliseconds. date-only, time-only and timestamp-offset stay text.
const dateTypes: Set<string> = new Set(['datetime', 'date', 'datetimeoffset', 'esrifieldtypedate', '[object date]']);

const booleanTypes: Set<string> = new Set(['boolean', 'bool', '[object boolean]']);

export function buildJsAttributes(dotNetObject: any): any {
    if (dotNetObject === null || dotNetObject === undefined) {
        return null;
    }

    if (!Array.isArray(dotNetObject)) {
        return dotNetObject;
    }

    const graphicAttributes: Record<string, any> = {};

    for (const attr of dotNetObject) {
        graphicAttributes[attr.key] = toJsValue(attr.value, attr.valueType);
    }

    return graphicAttributes;
}

function toJsValue(value: string | null | undefined, valueType: string | null | undefined): any {
    const type: string = (valueType ?? '').toLowerCase().replace(/^system\./, '');

    if (value === null || value === undefined || type === 'null') {
        return null;
    }

    // An ObjectId's JSON label is its .NET type name; its text is numeric unless the layer uses a text id.
    if (numericTypes.has(type) || type.endsWith('.objectid')) {
        return toNumberOrText(value);
    }

    if (booleanTypes.has(type)) {
        return value.toLowerCase() === 'true';
    }

    if (dateTypes.has(type)) {
        return toEpochMilliseconds(value);
    }

    if (type === 'object') {
        return JSON.stringify(value, null, 2);
    }

    return value;
}

// Text that does not parse as a number is kept as text, so a bad value shows up as itself rather than as NaN.
function toNumberOrText(value: string): any {
    if (value.trim() === '') {
        return null;
    }

    const parsed: number = Number(value);

    return Number.isNaN(parsed) ? value : parsed;
}

// .NET writes a DateTime in round-trip ("O") form; ArcGIS sends dates as epoch milliseconds, which arrive as digits.
// A DateTime that .NET read from ArcGIS was built from epoch milliseconds, so it holds UTC but carries no Kind, and
// its "O" text has no offset. Date.parse would read that as local time, so text with no offset is read as UTC.
function toEpochMilliseconds(value: string): any {
    if (value.trim() === '') {
        return null;
    }

    if (/^-?\d+$/.test(value)) {
        return Number(value);
    }

    const hasOffset: boolean = /(z|[+-]\d{2}:?\d{2})$/i.test(value);
    const isDateTime: boolean = value.includes('T');
    // "O" text carries seven fractional-second digits; the date-time string format defines three, and only V8
    // accepts the longer form on its own.
    const normalized: string = value.replace(/(\.\d{3})\d+/, '$1');
    const parsed: number = Date.parse(isDateTime && !hasOffset ? `${normalized}Z` : normalized);

    return Number.isNaN(parsed) ? value : parsed;
}

export async function buildDotNetAttributes(_jsObject: any): Promise<any> {
    // NOT USED
}
