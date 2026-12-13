import { ApiError } from "@/lib/firebase-admin";

export function assertExternalServicesEnabled() {
  if (process.env.EXTERNAL_SERVICES_ENABLED !== "true") {
    throw new ApiError("External AI and document services are disabled. Set EXTERNAL_SERVICES_ENABLED=true only after reviewing provider pricing and data practices.", 503);
  }
}
