import { Privacy } from "@/components/privacy";
import { pageMetadata } from "@/components/shell";

export const metadata = pageMetadata("ru", "privacy");

export default function Page() {
  return <Privacy locale="ru" />;
}
