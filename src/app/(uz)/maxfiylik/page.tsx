import { Privacy } from "@/components/privacy";
import { pageMetadata } from "@/components/shell";

export const metadata = pageMetadata("uz", "privacy");

export default function Page() {
  return <Privacy locale="uz" />;
}
