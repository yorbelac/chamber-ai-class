import type { Metadata } from "next";
import { OsProvider } from "@/components/os";
import { StartDeck } from "@/components/start-deck";

export const metadata: Metadata = { title: "Get set up" };

export default function StartPage() {
  return (
    <OsProvider>
      <StartDeck />
    </OsProvider>
  );
}
