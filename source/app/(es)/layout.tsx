import RootShell from "@/components/RootShell";
import { es } from "@/content/es";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(es);
export { viewport } from "@/lib/metadata";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
