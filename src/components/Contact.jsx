const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/wiam-talbaoui-b66656357/",
  },
  {
    label: "GitHub",
    href: "https://github.com/wieemm",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left */}
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Contact
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Let’s build something
              <span className="text-muted-foreground">
                {" "}meaningful.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
              I’m open to internship opportunities, collaborations,
              interesting projects, and conversations around technology,
              innovation, and entrepreneurship.
            </p>

            {/* Contact information */}
            <div className="mt-10 space-y-5">

              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Email
                </p>

                <a
                  href="mailto:talbaouiwiam0@gmail.com"
                  className="mt-1 block text-sm font-medium hover:text-primary transition-colors"
                >
                  talbaouiwiam0@gmail.com
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Location
                </p>

                <p className="mt-1 text-sm font-medium">
                  Oujda, Morocco
                </p>
              </div>

            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap gap-3">

              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted/40"
                >
                  {link.label}
                  <span>↗</span>
                </a>
              ))}

            </div>
          </div>

          {/* Form */}
          <div className="rounded-[2rem] border border-border/70 bg-muted/20 p-6 sm:p-8 lg:p-10">

            <form
              action="mailto:talbaouiwiam0@gmail.com"
              method="POST"
              encType="text/plain"
              className="space-y-6"
            >

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="Name"
                    type="text"
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="Email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>

              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="Subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="Message"
                  rows="6"
                  placeholder="Tell me a little about your project..."
                  required
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3.5 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Send Message
                <span>↗</span>
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}