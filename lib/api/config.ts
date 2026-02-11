export const apiConfig = {
  baseUrl: process.env.API_BASE_URL!,
  tenantId: process.env.API_TENANT_ID!,
  appId: process.env.API_APP_ID!,
  authToken: process.env.API_AUTH_TOKEN!,
} as const;

export function getProjectionUrl(projection: string): string {
  return `${apiConfig.baseUrl}/${apiConfig.tenantId}/${apiConfig.appId}/projections/${projection}`;
}
