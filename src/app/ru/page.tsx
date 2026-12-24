import { Landing } from "@/components/landing";
import { pageMetadata } from "@/components/shell";

export const metadata = pageMetadata("ru", "home");

export default function Page() {
  return <Landing locale="ru" />;
}
