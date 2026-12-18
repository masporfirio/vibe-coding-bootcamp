import Welcome from "@/components/Welcome";
import ShimmerQuote from "@/components/ShimmerQuote";
import BootcampFooter from "@/components/BootcampFooter";
import BackgroundSwitcher from "@/components/BackgroundSwitcher";

export default function Home() {
  const motto = process.env.NEXT_PUBLIC_MOTTO;

  return (
    <main className="min-h-screen flex flex-col">
      <BackgroundSwitcher>
        {motto ? <ShimmerQuote text={motto} /> : <Welcome />}
      </BackgroundSwitcher>

      <BootcampFooter />
    </main>
  );
}
