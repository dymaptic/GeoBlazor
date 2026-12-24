import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {buildJsAttributes} from '../attributes.ts';

// .NET sends a graphic's attributes as {key, value, valueType} records with the value as text. valueType is the
// .NET type name (AttributesDictionary's JSON converter), "oid"/"oid-text" for an ObjectId (its protobuf path), or an
// ArcGIS field type, and each has to land in ArcGIS as the JavaScript type its field holds.
function attribute(key: string, value: string | null, valueType: string): any {
    return {key, value, valueType};
}

describe('buildJsAttributes', () => {
    it('restores every .NET numeric type as a number', () => {
        const result = buildJsAttributes([
            attribute('int16', '7', 'System.Int16'),
            attribute('int32', '42', 'System.Int32'),
            attribute('int64', '9007199254740991', 'System.Int64'),
            attribute('byte', '255', 'System.Byte'),
            attribute('uint32', '4000000000', 'System.UInt32'),
            attribute('single', '1.5', 'System.Single'),
            attribute('double', '-2.25', 'System.Double'),
            attribute('decimal', '10.125', 'System.Decimal')
        ]);

        assert.deepEqual(result, {
            int16: 7,
            int32: 42,
            int64: 9007199254740991,
            byte: 255,
            uint32: 4000000000,
            single: 1.5,
            double: -2.25,
            decimal: 10.125
        });
    });

    it('restores the ArcGIS numeric field types as numbers', () => {
        const result = buildJsAttributes([
            attribute('objectid', '2', 'oid'),
            attribute('count', '3', 'integer'),
            attribute('small', '4', 'small-integer'),
            attribute('big', '5', 'big-integer'),
            attribute('ratio', '0.5', 'double'),
            attribute('weight', '1.25', 'single'),
            attribute('legacy', '6', 'esriFieldTypeInteger')
        ]);

        assert.deepEqual(result, {objectid: 2, count: 3, small: 4, big: 5, ratio: 0.5, weight: 1.25, legacy: 6});
    });

    it('sends a numeric ObjectId as a number and a text one as text', () => {
        const result = buildJsAttributes([
            attribute('OBJECTID', '12', 'long'),
            attribute('GlobalKey', 'abc-1', 'string'),
            attribute('oidFromJson', '13', 'dymaptic.GeoBlazor.Model.ObjectId')
        ]);

        assert.deepEqual(result, {OBJECTID: 12, GlobalKey: 'abc-1', oidFromJson: 13});
    });

    it('keeps a numeric-looking text ObjectId as text', () => {
        const result = buildJsAttributes([
            attribute('Join_ID', '0012', 'oid-text'),
            attribute('OBJECTID', '0012', 'string')
        ]);

        assert.deepEqual(result, {Join_ID: '0012', OBJECTID: '0012'});
    });

    it('sends a null attribute as null, not as an empty string', () => {
        const result = buildJsAttributes([
            attribute('fromConverter', '', 'null'),
            attribute('missingValue', null, 'System.String')
        ]);

        assert.deepEqual(result, {fromConverter: null, missingValue: null});
    });

    it('sends a DateTime as the epoch milliseconds an ArcGIS date field holds', () => {
        const result = buildJsAttributes([
            attribute('utc', '2026-12-08T16:30:00.0000000Z', 'System.DateTime'),
            attribute('epoch', '1765211400000', 'date')
        ]);

        assert.equal(result.utc, Date.UTC(2026, 11, 8, 16, 30));
        assert.equal(result.epoch, 1765211400000);
    });

    it('reads a DateTime with no offset as UTC, the way .NET built it from ArcGIS epoch milliseconds', () => {
        const result = buildJsAttributes([
            attribute('noKind', '2026-12-08T16:30:00.0000000', 'System.DateTime'),
            attribute('withOffset', '2026-12-08T10:30:00.0000000-06:00', 'System.DateTime')
        ]);

        assert.equal(result.noKind, Date.UTC(2026, 11, 8, 16, 30));
        assert.equal(result.withOffset, Date.UTC(2026, 11, 8, 16, 30));
    });

    it('keeps date-only, time-only, guid and text values as text', () => {
        const result = buildJsAttributes([
            attribute('day', '2026-12-08', 'System.DateOnly'),
            attribute('time', '16:30:00', 'time-only'),
            attribute('id', '0f8fad5b-d9cb-469f-a165-70867728950e', 'System.Guid'),
            attribute('name', 'Main St', 'System.String')
        ]);

        assert.deepEqual(result, {
            day: '2026-12-08',
            time: '16:30:00',
            id: '0f8fad5b-d9cb-469f-a165-70867728950e',
            name: 'Main St'
        });
    });

    it('sends a DateTimeOffset as epoch milliseconds', () => {
        const result = buildJsAttributes([
            attribute('created', '2026-12-08T16:30:00.0000000-06:00', 'System.DateTimeOffset'),
            attribute('label', '2026-12-08', 'string')
        ]);

        assert.equal(result.created, Date.UTC(2026, 11, 8, 22, 30));
        assert.equal(result.label, '2026-12-08');
    });

    it('keeps a text field whose value looks like a date or a time as text', () => {
        const result = buildJsAttributes([
            attribute('day', '2026-12-08', 'esriFieldTypeString'),
            attribute('clock', '10:30', 'string'),
            attribute('count', '42', 'string')
        ]);

        assert.deepEqual(result, {day: '2026-12-08', clock: '10:30', count: '42'});
    });

    it('restores booleans', () => {
        const result = buildJsAttributes([
            attribute('yes', 'True', 'System.Boolean'),
            attribute('no', 'false', '[object Boolean]')
        ]);

        assert.deepEqual(result, {yes: true, no: false});
    });

    it('keeps text whose numeric type does not parse, rather than sending NaN', () => {
        const result = buildJsAttributes([attribute('code', 'n/a', 'System.Int32')]);

        assert.deepEqual(result, {code: 'n/a'});
    });

    it('passes a plain attributes object through and maps null to null', () => {
        const plain = {a: 1, b: 'x'};

        assert.equal(buildJsAttributes(plain), plain);
        assert.equal(buildJsAttributes(null), null);
        assert.equal(buildJsAttributes(undefined), null);
    });
});
