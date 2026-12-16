import { useEffect } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";
import { APP_STORE_URL } from "@/lib/links";

const TEXT = "#E8ECF1";
const BODY = "#C9D2DC";
const MUTED = "#8E9AA8";
const TINT = "#A9C3E0";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="m-0 text-[28px] leading-tight" style={{ color: TEXT, fontWeight: 400 }}>{title}</h2>
      <div className="mt-4 space-y-4 text-[17px] leading-[1.7]" style={{ color: BODY }}>{children}</div>
    </section>
  );
}

export default function About() {
  useEffect(() => {
    document.title = "About | Nouri";
  }, []);

  return (
    <div className="min-h-screen pt-16" style={{ background: "#05070C" }}>
      <article className="max-w-[38rem] mx-auto px-5 md:px-0 pt-14 pb-10">
        <h1 className="m-0 text-[40px] md:text-[56px] leading-[1.05]" style={{ color: TEXT }}>About Nouri</h1>
        <p className="mt-6 mb-0 font-serif text-[22px] leading-snug" style={{ color: TEXT }}>
          Seeing how vast the universe is, and how small and rare our world is within it, can make a hard day feel a
          little lighter. Nouri is built around that idea.
        </p>

        <Section title="What you can do here">
          <p className="m-0">
            Fly through the Solar System in 3D, with every planet where it really is today. Zoom from the smallest length
            physics can describe out to the edge of the observable universe. Watch a star being born. Find out what is in
            your sky tonight, or send a note out with the light leaving Earth and follow it to a star.{" "}
            {APP_STORE_URL ? (
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: TINT }}>
                The Nouri app
              </a>
            ) : "The Nouri app"}{" "}
            brings the same calm space to your phone.
          </p>
        </Section>

        <Section title="How we make it">
          <p className="m-0">
            Nouri is free, with no ads, no premium tiers and no account to sign up for. Nothing you do here is tracked.
          </p>
          <p className="mt-4 mb-0">
            Every fact is checked against where it came from, and every source is listed on the{" "}
            <Link href="/credits" className="underline underline-offset-4" style={{ color: TINT }}>credits page</Link>. When we
            add a thought of our own, we keep it apart from the science, so you can always tell which is which.
          </p>
          <p className="mt-4 mb-0">
            As Stellara grows, we want to put telescopes into UK schools and community groups, so more people can see
            these things for themselves.
          </p>
        </Section>

        <Section title="Who makes it">
          <p className="m-0">
            Nouri is made by Stellara, a space education project based in the UK. The 3D universe is built with Three.js,
            and imagery comes from NASA, ESA and the Canadian Space Agency.
          </p>
          <p className="m-0 text-[14px] leading-relaxed" style={{ color: MUTED }}>
            Planet positions use NASA JPL orbital elements. Planet and Sun surfaces are from{" "}
            <a href="https://www.solarsystemscope.com/textures/" className="underline underline-offset-2" style={{ color: BODY }}>Solar System Scope</a>,
            used under CC BY 4.0. The night sky uses the Yale Bright Star Catalogue. The typefaces are Newsreader and
            Instrument Sans, both under the SIL Open Font License. The galaxies near us come from the Local Volume
            Database.{" "}
            <Link href="/credits" className="underline underline-offset-2" style={{ color: BODY }}>Every source and credit</Link>.
          </p>
        </Section>

        <p className="mt-14 mb-0 text-[17px]">
          <Link href="/" className="underline underline-offset-4" style={{ color: TINT }}>Open the universe</Link>
        </p>
      </article>
      <Footer />
    </div>
  );
}
