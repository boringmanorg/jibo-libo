import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

/** Both pop-up message hosts, loaded together after the first paint (see __root.tsx). */
export default function DeferredToasters() {
  return (
    <>
      <Toaster />
      <Sonner />
    </>
  );
}
