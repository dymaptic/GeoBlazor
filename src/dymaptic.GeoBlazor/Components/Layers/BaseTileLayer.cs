namespace dymaptic.GeoBlazor.Components.Layers;

public abstract partial class BaseTileLayer
{


    /// <inheritdoc />
    public override LayerType Type => LayerType.BaseTile;


    /// <summary>
    ///     Returns the bounds of the tile as an array of four numbers that be readily converted to an Extent object.
    /// </summary>
    /// <param name="level">
    ///     The level of detail (LOD) of the tile.
    /// </param>
    /// <param name="row">
    ///     The tile's row (y) position in the dataset.
    /// </param>
    /// <param name="col">
    ///     The tile's column (x) position in the dataset.
    /// </param>
    /// <returns>
    ///     Returns an array with the following structure: [xmin, ymin, xmax, ymax]
    /// </returns>
    [CodeGenerationIgnore]
    public async Task<double[]> GetTileBounds(int level, int row, int col)
    {
        return await JsComponentReference!.InvokeAsync<double[]>("getTileBounds", level, row, col);
    }

    /// <summary>
    ///     Returns the bounds of the tile as an Extent object.
    /// </summary>
    /// <param name="level">
    ///     The level of detail (LOD) of the tile.
    /// </param>
    /// <param name="row">
    ///     The tile's row (y) position in the dataset.
    /// </param>
    /// <param name="col">
    ///     The tile's column (x) position in the dataset.
    /// </param>
    public async Task<Extent> GetTileBoundsAsExtent(int level, int row, int col)
    {
        double[] bounds = await GetTileBounds(level, row, col);
        return new Extent(bounds[2], bounds[0], bounds[3], bounds[1]);
    }

    /// <summary>
    ///     Retrieves the tiling scheme information for the layer.
    /// </summary>
    public async Task<TileInfo?> GetTileInfo()
    {
        return await JsComponentReference!.InvokeAsync<TileInfo?>("getTileInfo");
    }

    /// <summary>
    ///     Changes the current effect on the layer.
    /// </summary>
    /// <param name="effect">
    ///     The effect to apply to the layer.
    /// </param>
    public async Task SetEffect(Effect? effect)
    {
        await JsComponentReference!.InvokeVoidAsync("setEffect", effect);
    }

}