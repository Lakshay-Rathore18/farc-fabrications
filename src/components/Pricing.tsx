import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { SectionEyebrow } from './ui';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Billing = 'monthly' | 'yearly';

const PLANS = [
  {
    name: 'Starter',
    monthly: 'Free estimate',
    yearly: 'Free estimate',
    period: { monthly: '', yearly: '' },
    description: 'For individuals and hobbyists exploring 3D printing for the first time.',
    features: [
      'Up to 2 active jobs',
      'Standard FDM materials only',
      '3–5 business day turnaround',
      'Email support',
      'Web order portal access',
    ],
    pro: false,
  },
  {
    name: 'Studio',
    monthly: '$249',
    yearly: '$199',
    period: { monthly: '/mo', yearly: '/mo, billed yearly' },
    description: 'For design studios, freelancers, and product teams with recurring print needs.',
    features: [
      'Unlimited job submissions',
      'FDM + SLA + SLS materials',
      'Priority 24–48hr turnaround',
      'Dedicated account manager',
      'Volume discount pricing',
    ],
    pro: false,
  },
  {
    name: 'Enterprise',
    monthly: '$Custom',
    yearly: '$Custom',
    period: { monthly: '', yearly: '' },
    description:
      'For manufacturers, medical device companies, and industrial clients requiring guaranteed SLAs.',
    features: [
      'Unlimited volume',
      'Full material library incl. Metal & Nylon',
      'Same-day emergency turnaround',
      'White-label packaging',
      'NDAs, ISO documentation, CMM reports',
    ],
    pro: true,
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly');

  return (
    <section id="pricing" className="c3-section scroll-mt-24" aria-labelledby="pricing-heading">
      {/* Pricing noise field */}
      <div className="c3-noise-overlay" aria-hidden="true" />

      {/* Outlined watermark */}
      <div className="c3-watermark" aria-hidden="true">
        <span>Precision.</span>
        <span>Fabricated.</span>
      </div>

      <div className="c3-inner">
        <div className="c3-header">
          <div className="flex justify-center">
            <SectionEyebrow label="Pricing" tag="No surprises" />
          </div>
          <h2
            id="pricing-heading"
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl"
          >
            Pay for parts, <br className="md:hidden" /> not promises.
          </h2>

          <div className="c3-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === 'yearly'}
              onClick={() => setBilling('yearly')}
            >
              Yearly
            </button>
            <span className="c3-save-pill">Save 20%</span>
          </div>
        </div>

        <ul className="c3-grid">
          {PLANS.map((plan, index) => (
            <motion.li
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
              className={plan.pro ? 'c3-card c3-card-pro' : 'c3-card'}
            >
              {plan.pro ? <span className="c3-flag">Guaranteed SLAs</span> : null}
              <h3 className="c3-plan-name">{plan.name}</h3>
              <p className="c3-price">
                <span className="c3-amount">{billing === 'monthly' ? plan.monthly : plan.yearly}</span>
                {plan.period[billing] ? <span className="c3-period">{plan.period[billing]}</span> : null}
              </p>
              <p className="c3-desc">{plan.description}</p>
              <ul className="c3-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check className="h-4 w-4 text-[#A4F4FD]" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={plan.pro ? 'c3-cta c3-cta--pro' : 'c3-cta'}>
                {plan.pro ? `Talk to us — ${plan.name}` : `Start with ${plan.name}`}
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
