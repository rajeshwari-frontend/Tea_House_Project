import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import SectionHeading from "@/components/CustomerComponent/SectionHeading";

const contactDetails = [
  { icon: FiMapPin, label: "Visit us", value: "Chennai, Tamil Nadu" },
  { icon: FiMail, label: "Email", value: "teahouse@gmail.com", href: "mailto:teahouse@gmail.com" },
  { icon: FiPhone, label: "Call us", value: "9952562926", href: "tel:9952562926" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-tea-panel px-5 py-16 text-[#fff8ee] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Come by for a cup"
          title="We’d love to see you."
          description="Drop in, say hello, and find a new favorite in the tea house."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-3">
            {contactDetails.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-tea-black p-5 transition hover:border-tea-orange/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-tea-orange/10 text-lg text-tea-orange-light">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-[#a99f91]">{label}</span>
                    <span className="mt-1 block text-sm font-medium text-[#f4eee5]">{value}</span>
                  </span>
                </div>
              );

              return href ? (
                <a key={label} href={href} className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tea-orange">{content}</a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </div>

          <div className="rounded-xl border border-tea-orange/20 bg-tea-black p-6 sm:p-8">
            <div className="flex items-center gap-3 text-tea-orange-light">
              <FiClock aria-hidden="true" />
              <h3 className="text-sm font-semibold uppercase tracking-wider">Opening hours</h3>
            </div>
            <p className="mt-6 font-serif text-2xl text-[#fff8ee]">Every day</p>
            <p className="mt-2 text-sm text-[#c8c0b5]">5:00 AM – 10:00 PM</p>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-[#a99f91]">
              Early cup or evening catch-up, the kettle is always on.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
