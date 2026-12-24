import { Landing } from "@/components/landing";
import { pageMetadata } from "@/components/shell";

export const metadata = pageMetadata("uz", "home");

export default function Page() {
  return <Landing locale="uz" />;
}
