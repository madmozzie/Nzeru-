import type { Resource } from "@/lib/types";
import { ResourceDownloadCard } from "@/components/resource-download-card";

export function ResourceCard({ resource }: { resource: Resource }) {
  return <ResourceDownloadCard resource={resource} />;
}
