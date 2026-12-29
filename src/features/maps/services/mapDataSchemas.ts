import {z} from "zod";

export const rawDatastoreRecordSchema = z.record(z.string(), z.unknown());

export const ckanDatastoreResultSchema = z
    .object({
        records: z.array(rawDatastoreRecordSchema).optional().default([]),
        total: z.number().optional(),
    })
    .passthrough();

export const geoJsonFeatureSchema = z.object({
    type: z.literal("Feature"),
    geometry: z.object({
        type: z.literal("Point"),
        coordinates: z.tuple([z.number().finite(), z.number().finite()]),
    }),
    properties: z.record(z.string(), z.unknown()),
    id: z.union([z.string(), z.number()]).optional(),
});

export const geoJsonFeatureCollectionSchema = z.object({
    type: z.literal("FeatureCollection"),
    features: z.array(geoJsonFeatureSchema),
});

export type RawDatastoreRecord = z.infer<typeof rawDatastoreRecordSchema>;

export const parseRecordArray = <T>(
    rawPayload: unknown,
    itemSchema: z.ZodType<T>,
): { valid: T[]; droppedCount: number } => {
    if (!Array.isArray(rawPayload)) {
        throw new Error("Beklenmeyen API yanıt formatı: dizi bekleniyordu.");
    }

    const valid: T[] = [];
    let droppedCount = 0;

    for (const item of rawPayload) {
        const result = itemSchema.safeParse(item);
        if (result.success) {
            valid.push(result.data);
        } else {
            droppedCount += 1;
        }
    }

    return {valid, droppedCount};
};

export const extractDatastoreRecords = (rawPayload: unknown): RawDatastoreRecord[] => {
    if (Array.isArray(rawPayload)) {
        return rawPayload.filter((item): item is RawDatastoreRecord => Boolean(item) && typeof item === "object" && !Array.isArray(item));
    }

    const parsed = ckanDatastoreResultSchema.safeParse(rawPayload);
    if (parsed.success) {
        return parsed.data.records;
    }

    throw new Error("Beklenmeyen CKAN Datastore yanıt formatı: records dizisi bulunamadı.");
};
