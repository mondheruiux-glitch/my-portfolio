import { About } from "@/components/about";
import { AllWork } from "@/components/all-work";
import { BookProvider } from "@/components/book-provider";
import { Contact } from "@/components/contact";
import { FeaturedWork } from "@/components/featured-work";
import { WithClaude } from "@/components/with-claude";
import { Hero } from "@/components/hero";
import { MotionRoot } from "@/components/motion";
import { Nav } from "@/components/nav";
import { Services } from "@/components/services";
import { StackShelf } from "@/components/stack-shelf";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <MotionRoot>
      <BookProvider>
        <a
          href="#work"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background focus:translate-y-0"
        >
          Skip to the work
        </a>
        <Nav />
        <main className="[overflow-x:clip]">
          <Hero />
          <FeaturedWork />
          <AllWork />
          <About />
          <WithClaude />
          <Services />
          <StackShelf />
          <Testimonials />
        </main>
        <Contact />
      </BookProvider>
    </MotionRoot>
  );
}
