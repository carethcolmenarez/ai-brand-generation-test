import ImageGeneratorForm from "@/components/ImageGeneratorForm";
import AppShell from "@/components/AppShell";

export default function ImageGeneratorPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-xl">
        <ImageGeneratorForm />
      </div>
    </AppShell>
  );
}
