import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: (
      <p>
        By accessing or using JobHuntingU, you agree to these Terms of Service and any additional terms presented for a specific service. If you do not agree, do not use the website or its services.
      </p>
    ),
  },
  {
    id: 'services',
    title: '2. Our Services',
    content: (
      <p>
        JobHuntingU provides career coaching, job-search tools, educational resources, community programs, and related services. We may update, change, or discontinue features as our services evolve.
      </p>
    ),
  },
  {
    id: 'accounts',
    title: '3. Accounts and Access',
    content: (
      <>
        <p>
          You are responsible for keeping your account information accurate and for maintaining the confidentiality of your login credentials. Notify us promptly if you believe your account has been used without authorization.
        </p>
        <p>
          You may not share, sell, transfer, or use an account in a way that violates these Terms or applicable law.
        </p>
      </>
    ),
  },
  {
    id: 'payments',
    title: '4. Purchases and Payments',
    content: (
      <p>
        If you purchase a program or service, the applicable price and refund terms will be shown before payment. Fees are due as described at checkout, and we reserve the right to correct pricing errors or refuse fraudulent transactions.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    title: '5. Acceptable Use',
    content: (
      <>
        <p>You agree not to misuse JobHuntingU or attempt to:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Break or bypass website security or access controls</li>
          <li>Upload malware or harmful, abusive, fraudulent, or unlawful content</li>
          <li>Scrape, copy, or redistribute services except where permitted</li>
          <li>Interfere with the experience or data of another user</li>
          <li>Represent another person or organization without authorization</li>
        </ul>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: '6. Intellectual Property',
    content: (
      <p>
        The JobHuntingU website, branding, course materials, software, and original content are owned by JobHuntingU or its licensors and are protected by applicable intellectual-property laws. Your right to use them is limited to the scope granted through these Terms.
      </p>
    ),
  },
  {
    id: 'career-results',
    title: '7. Career and Employment Results',
    content: (
      <p>
        JobHuntingU provides education and professional support but does not guarantee employment, interviews, compensation, or a particular career outcome. Your results depend on factors including your experience, performance, qualifications, and the job market.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: '8. Third-Party Services',
    content: (
      <p>
        Our website may contain links or integrations operated by third parties. We are not responsible for third-party websites, products, or services, and you are subject to their terms and privacy practices when you use them.
      </p>
    ),
  },
  {
    id: 'disclaimer',
    title: '9. Disclaimers',
    content: (
      <p>
        JobHuntingU services are provided on an “as is” and “as available” basis to the extent permitted by law. We disclaim warranties of merchantability, fitness for a particular purpose, and uninterrupted or error-free operation.
      </p>
    ),
  },
  {
    id: 'limitation',
    title: '10. Limitation of Liability',
    content: (
      <p>
        To the fullest extent permitted by law, JobHuntingU will not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of the website or services.
      </p>
    ),
  },
  {
    id: 'termination',
    title: '11. Suspension and Termination',
    content: (
      <p>
        We may suspend or terminate access when reasonably necessary to protect users, maintain service, prevent misuse, or comply with legal obligations. Where appropriate, we will provide notice and a lawful opportunity to resolve the issue.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '12. Changes to These Terms',
    content: (
      <p>
        We may revise these Terms from time to time. Updated terms will be posted on this page with a revised effective date. Continued use after changes become effective means you accept the revised Terms.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '13. Contact Us',
    content: (
      <p>
        Questions about these Terms may be sent through our{' '}
        <Link to="/contact" className="font-medium text-primary underline-offset-4 hover:underline">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

const TermsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service | JobHuntingU</title>
        <meta
          name="description"
          content="Review the terms that apply to your use of JobHuntingU's website and career services."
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
              <Scale className="h-6 w-6" />
            </div>
            <p className="mx-auto mb-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">
              Legal information
            </p>
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              Terms of Service
            </h1>
            <p className="mx-auto text-sm text-white/65">
              Effective December 2, 2026 · Last updated December 2, 2026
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
                  <nav aria-label="Terms of Service sections" className="space-y-2">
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
                <p className="mb-10 leading-relaxed text-muted-foreground">
                  These Terms explain the rules for using JobHuntingU and describe responsibilities that apply to our website and services.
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

                <div className="mt-12 border-t pt-8">
                  <Link
                    to="/privacy"
                    className="inline-flex items-center font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    Read our Privacy Policy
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
};

export default TermsPage;
