import { useEffect } from "react";
import { Link } from "wouter";
import { CONTACT_EMAIL } from "@/lib/links";

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 mb-3 text-[24px] font-normal " style={{ color: "#E8ECF1" }}>
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-0 mb-4 leading-relaxed" style={{ color: "#A3AFBC" }}>{children}</p>;
}

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy | Nouri";
  }, []);

  return (
    <div className="min-h-screen px-6 pt-28 pb-20" style={{ background: "#05070C", color: "#E8ECF1" }}>
      <div className="max-w-2xl mx-auto">
        <h1 className="m-0 text-[40px] md:text-[56px] leading-[1.05]">Privacy policy</h1>
        <p className="mt-2 mb-12 text-sm" style={{ color: "#7C8794" }}>Last updated: 22 December 2026</p>

        <P>
          Stellara runs the Nouri mobile app and the Nouri website at stellaraspace.com. This page explains what
          information each of them handles.
        </P>

        <Heading>The Nouri app</Heading>
        <P>
          The app does not collect personal data. Everything you enter, including your birthday, your notes
          and your location, is stored only on your device. Nothing is sent to us or to anyone else.
        </P>
        <P>
          The app asks for your location only to work out what is visible in your sky. Your location is processed on
          your device and never leaves it.
        </P>
        <P>
          To show this week's picture on its Explore page, the app checks our site for a new one, at most every six
          hours, and loads the picture from NASA or ESA. If you turn on the reminder for new pictures, it also checks
          in the background. Nothing about you is sent with these requests.
        </P>
        <P>
          If you choose to send a note as real light, the app asks for permission to use the camera. It needs this only
          to switch on your phone's torch. It never takes photos or video.
        </P>

        <Heading>The website</Heading>
        <P>
          You do not need an account to use the website, and we do not use advertising, analytics or tracking.
        </P>
        <P>
          Tonight does not ask for your location.
        </P>
        <P>
          Notes you send to the universe are kept only in your browser, and never reach us. If you copy a note's link,
          the note is written into the link itself, after the # sign, a part of the address browsers do not send to
          any server. Anyone you give the link to can read the note. A calendar reminder is a file made in your
          browser for your own calendar.
        </P>
        <P>
          This week and the Voyager view load images from NASA and ESA, and the exoplanet pages load NASA's exoplanet archive through our own site. Our typefaces are served from our own site. Tonight is worked out entirely in your
          browser. As with any website, those
          services can see your IP address when your browser contacts them.
        </P>

        <Heading>Mailing list</Heading>
        <P>
          If you choose to join our mailing list, we store your email address with Mailchimp, which we use to send
          occasional emails. We only use it for that. Every email has an unsubscribe link, or you can ask us to
          remove you at any time.
        </P>
        <P>
          To stop automated sign ups, our server remembers the IP address that used the form for up to an hour, then
          forgets it.
        </P>

        <Heading>Contact</Heading>
        <P>
          Questions, or want your email removed? Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline" style={{ color: "#A9C3E0" }}>{CONTACT_EMAIL}</a>.
        </P>

        <div className="mt-16 pt-8 border-t" style={{ borderColor: "#1C2533" }}>
          <Link href="/" className="text-sm no-underline" style={{ color: "#A3AFBC" }}>Back to Nouri</Link>
        </div>
      </div>
    </div>
  );
}
