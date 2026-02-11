export interface ProjectionResponse<T> {
  projection: string;
  collection: string;
  count: number;
  totalCount: number;
  documents: T[];
  pagination: {
    limit: number;
    offset: number;
  };
}
