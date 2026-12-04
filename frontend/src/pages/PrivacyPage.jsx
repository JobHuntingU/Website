import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const sections = [
  {
    id: 'who-we-are',
    title: '1. Who We Are',
    content: (
      <p>
        This Privacy Policy describes how JobHuntingU handles information when you visit our website, contact us, or use our career services. If you have a privacy question or request, contact us at{' '}
        <a className="font-medium text-primary underline-offset-4 hover:underline" href="mailto:jerry@jobhuntingu.com">
          jerry@jobhuntingu.com
        </a>
        .
      </p>
    ),
  },
  {
    id: 'information',
    title: '2. Information We Collect',
    content: (
      <>
        <p>
          When you submit our contact form, we collect the information you provide, which may include your name, email address, phone number, job title, service interest, preferred contact method, and message.
        </p>
        <p>
          Our website also uses Google Analytics and Microsoft Clarity. These services may collect information about your browser, device, pages visited, and interactions with the site. The data collected can depend on your settings and the providers’ technologies.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Information',
    content: (
      <>
        <p>We use information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Respond to inquiries and provide requested services</li>
          <li>Operate, maintain, and improve our website and services</li>
          <li>Understand website traffic and how visitors use our pages</li>
          <li>Protect our services, prevent misuse, and meet legal obligations</li>
          <li>Send promotional communications where permitted; you can opt out of marketing emails at any time</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies-analytics',
    title: '4. Cookies and Analytics',
    content: (
      <p>
        Google Analytics and Microsoft Clarity are currently included on our website and may use cookies or similar technologies to measure traffic and understand visitor interactions. You can manage cookies through your browser settings. Blocking cookies may affect some site features, and browser controls may not disable every tracking technology.
      </p>
    ),
  },
  {
    id: 'advertising',
    title: '5. Advertising and Measurement',
    content: (
      <>
        <p>
          We may use advertising or campaign-measurement services in the future. If enabled, those services may use cookies, pixels, or similar technologies to measure campaign performance, limit repeated ads, or show ads based on browsing activity. Their collection and use of information is governed by their own privacy notices and settings.
        </p>
        <p>
          The website code currently includes Google Analytics and Microsoft Clarity; this does not confirm that advertising pixels or personalized advertising are active. We will update this notice and provide choices where required before enabling additional advertising technologies.
        </p>
        <p>
          If we enable targeted advertising, we may disclose online identifiers or browsing activity to advertising providers. Depending on your location, this may be considered “selling” or “sharing” personal information even if no money changes hands. Where applicable, you may contact us to exercise your right to opt out.
        </p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: '6. When We Share Information',
    content: (
      <>
        <p>
          We may share information with service providers that help us operate the website or deliver services, and when necessary to protect our rights, comply with law, or complete a transaction you request.
        </p>
        <p>
          Contact-form submissions are stored in our systems. If our Systeme.io integration is configured, contact details such as your name, email, and phone number may also be sent to Systeme.io to manage the inquiry. Google Analytics and Microsoft Clarity receive website usage information as described above.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: '7. Data Retention and Security',
    content: (
      <p>
        We keep information for as long as reasonably necessary for the purposes described in this policy, including responding to requests, providing services, and meeting legal or operational requirements. We use reasonable safeguards to protect information, but no online service can guarantee absolute security.
      </p>
    ),
  },
  {
    id: 'your-choices',
    title: '8. Your Choices and Privacy Rights',
    content: (
      <>
        <p>
          Depending on where you live, you may have rights to request access to, correction of, or deletion of personal information, or to object to or limit certain uses. To make a request, email{' '}
          <a className="font-medium text-primary underline-offset-4 hover:underline" href="mailto:jerry@jobhuntingu.com">
            jerry@jobhuntingu.com
          </a>
          . We may need to verify your identity and will respond as required by applicable law.
        </p>
        <p>
          You can opt out of marketing emails using the unsubscribe instructions in the message. You can also adjust browser cookie settings and use privacy controls offered by analytics or advertising providers. If targeted advertising is enabled, you may contact us to request an opt out where applicable. This site does not currently provide a separate cookie-preference panel.
        </p>
      </>
    ),
  },
  {
    id: 'international',
    title: '9. International Processing',
    content: (
      <p>
        We and our service providers may process information in countries other than the one where you live. Privacy protections in those countries may differ. Where required, we use appropriate safeguards for international transfers.
      </p>
    ),
  },
  {
    id: 'children',
    title: '10. Children’s Privacy',
    content: (
      <p>
        Our website and services are intended for adults seeking career support, not children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us information, contact us so we can review and address it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '11. Changes to This Policy',
    content: (
      <p>
        We may update this Privacy Policy as our services or data practices change. We will post the revised policy here and update its effective date. Please review it periodically, especially before providing information or using new features.
      </p>
    ),
  },
];

const PrivacyPage = () => (
  <>
    <Helmet>
      <title>Privacy Policy | JobHuntingU</title>
      <meta
        name="description"
        content="Learn how JobHuntingU collects, uses, and shares information, including website analytics and advertising-related choices."
      />
    </Helmet>

    <section className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-slate-900 py-16 text-white sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black opacity-80" />
      <div className="section-container relative z-10 mx-auto w-full max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="mx-auto mb-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">
            Your privacy
          </p>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto text-sm text-white/65">
            Effective December 3, 2026 · Last updated December 3, 2026
          </p>
        </motion.div>
      </div>
    </section>

    <section className="bg-background py-16 sm:py-20">
      <div className="section-container">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="border-border/70">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">On this page</CardTitle>
              </CardHeader>
              <CardContent>
                <nav aria-label="Privacy Policy sections" className="space-y-2">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </aside>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="min-w-0"
          >
            <div className="rounded-xl border border-border/70 bg-card px-6 py-8 shadow-sm sm:px-10 sm:py-10">
              <p className="mb-10 rounded-lg border border-primary/20 bg-primary/5 p-4 leading-relaxed text-muted-foreground">
                This temporary policy reflects the analytics tools and contact form currently present on our website. Please review it against your actual data practices and applicable requirements before launching advertising campaigns or adding new tracking tools.
              </p>

              <div className="space-y-10">
                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground">
                      {section.title}
                    </h2>
                    <div className="space-y-4 leading-7 text-muted-foreground">
                      {section.content}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t pt-8">
                <Link
                  to="/terms"
                  className="inline-flex items-center font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Read our Terms of Service
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Contact us about privacy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  </>
);

export default PrivacyPage;
