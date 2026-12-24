namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     Union type for a <see cref="Graphic"/> or an <see cref="Model.ObjectId"/> (string or numeric), used by layer view highlight methods.
/// </summary>
[CodeGenerationIgnore]
[JsonConverter(typeof(UnionConverter<GraphicIdentifier>))]
public record GraphicIdentifier
{
    /// <summary>
    ///     The target as a <see cref="Graphic"/>.
    /// </summary>
    public Graphic? Graphic { get; set; }

    /// <summary>
    ///     The target as an <see cref="Model.ObjectId"/>.
    /// </summary>
    public ObjectId? ObjectId { get; set; }

    /// <summary>
    ///     Implicit conversion from <see cref="Graphic"/>.
    /// </summary>
    public static implicit operator GraphicIdentifier(Graphic graphic) => new() { Graphic = graphic };

    /// <summary>
    ///     Implicit conversion from <see cref="Model.ObjectId"/>.
    /// </summary>
    public static implicit operator GraphicIdentifier(ObjectId objectId) => new() { ObjectId = objectId };

    /// <summary>
    ///     Implicit conversion from <see cref="string"/>.
    /// </summary>
    public static implicit operator GraphicIdentifier(string value) => new() { ObjectId = (ObjectId)value };

    /// <summary>
    ///     Implicit conversion from <see cref="int"/>.
    /// </summary>
    public static implicit operator GraphicIdentifier(int value) => new() { ObjectId = (ObjectId)(long)value };

    /// <summary>
    ///     Implicit conversion from <see cref="long"/>.
    /// </summary>
    public static implicit operator GraphicIdentifier(long value) => new() { ObjectId = (ObjectId)value };
}