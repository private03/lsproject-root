import { apiRequest } from "@/lib/api-client";

export type HealthResponse = {
  status: string;
};

export function getHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>("/health", {
    cache: "no-store",
  });
}
