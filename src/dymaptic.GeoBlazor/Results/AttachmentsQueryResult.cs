namespace dymaptic.GeoBlazor.Results;

/// <summary>
///     Represents the result of a query for attachments, grouped by the source feature objectIds.
///     ArcGIS returns every attachment of a feature, so each objectId maps to an array.
/// </summary>
public class AttachmentsQueryResult : Dictionary<long, AttachmentInfo[]>;