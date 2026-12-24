import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {buildDotNetMultipointPoints} from '../multipointPoints.ts';

// A geometry operator's Multipoint result reaches .NET as JSON, and .NET's Multipoint.Points is a list of Point
// objects. ArcGIS hands over coordinate arrays instead, and deserializing those fails at $.points[0], which is
// what left the boundary operator unable to return a multipoint.
describe('buildDotNetMultipointPoints', () => {
    it('turns coordinate arrays into the point objects the .NET reader accepts', () => {
        assert.deepEqual(buildDotNetMultipointPoints([[0, 0], [10, 0]], false, false),
            [
                {type: 'point', x: 0, y: 0},
                {type: 'point', x: 10, y: 0}
            ]);
    });

    it('keeps z where the geometry has z values', () => {
        assert.deepEqual(buildDotNetMultipointPoints([[1, 2, 3]], true, false),
            [{type: 'point', x: 1, y: 2, z: 3}]);
    });

    it('reads m from the third coordinate when the geometry has no z values', () => {
        assert.deepEqual(buildDotNetMultipointPoints([[1, 2, 3]], false, true),
            [{type: 'point', x: 1, y: 2, m: 3}]);
    });

    it('reads m from the fourth coordinate when the geometry has z values', () => {
        assert.deepEqual(buildDotNetMultipointPoints([[1, 2, 3, 4]], true, true),
            [{type: 'point', x: 1, y: 2, z: 3, m: 4}]);
    });
});
