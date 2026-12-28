import PageClose from "./PageClose";
import SiteHeader from "./SiteHeader";

/* The page shown after the scheduling calendar: /thank-you (booked) and
   /call-not-booked (closed without picking a time). Figma n9SjmDjzB1PeZAYJ5w43fr
   → "Full page · Booking confirmed / Call not booked" (in 8103:13716): one
   centred column and the site footer. `fullNav`: the booking is done, so
   /thank-you gets the site's main nav; otherwise the Book a Call header. */
export default function PostBooking({
  children,
  fullNav = false,
}: {
  children: React.ReactNode;
  fullNav?: boolean;
}) {
  return (
    <>
      <SiteHeader brandsOnly={!fullNav} lightHero />
      <main
        id="main"
        tabIndex={-1}
        className="flex flex-1 flex-col overflow-x-clip bg-white outline-none"
      >
        <div className="mx-auto flex w-full max-w-section flex-col items-center px-section-x-sm pb-16 pt-28 text-center md:px-section-x-md md:pb-24 md:pt-[9.5rem]">
          {children}
        </div>
      </main>
      <PageClose />
    </>
  );
}
