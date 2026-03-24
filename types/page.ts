export type PageRecord = Record<string, unknown>;

export type PagePayloadObject = PageRecord;
export type PagePayloadArray = PageRecord[];
export type PagePayloadNullable = null;

export type PagePayload =
  | PagePayloadObject
  | PagePayloadArray
  | PagePayloadNullable;

export interface ApiEnvelope<TData> {
  success?: boolean;
  data?: TData;
  message?: string;
}
