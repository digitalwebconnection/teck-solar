import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Database,
  Settings,
  Share2,
  Lock,
  Cookie,
  UserCheck,
  RefreshCw,
  MessageSquare,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { contactDetails } from '@/data/navigation';

const LAST_UPDATED = 'November 2026';

interface PolicySection {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: typeof Database;
  content: ReactNode;
}

const HIGHLIGHTS = [
  {
    icon: Lock,
    title: 'Never Sold or Rented',
    desc: 'We never sell your personal details to third-party lead brokers or marketers.',
  },
  {
    icon: ShieldCheck,
    title: 'APP & Privacy Act Compliant',
    desc: 'Handled strictly under the Australian Privacy Principles (Privacy Act 1988).',
  },
  {
    icon: UserCheck,
    title: 'Full Transparency & Control',
    desc: 'Request access, corrections, or opt out of communications at any time.',
  },
];

const SECTIONS: PolicySection[] = [
  {
    id: 'information-we-collect',
    number: '01',
    title: 'Information We Collect',
    shortTitle: 'Information We Collect',
    icon: Database,
    content: (
      <>
        <p>
          When you request a solar quote, book a site inspection, or communicate with Teck Solar, we
          collect personal and property information reasonably necessary to design and deliver your
          clean energy system:
        </p>
        <div className="not-prose mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              label: 'Identity & Contact',
              detail: 'Full name, email address, phone number, and installation property address.',
            },
            {
              label: 'Property & Energy Usage',
              detail:
                'Roof layout, shading, NMI, electricity bills, and load profile for system sizing.',
            },
            {
              label: 'Rebate & Compliance',
              detail: 'Details needed for STC claims, state solar rebates, and DNSP approvals.',
            },
            {
              label: 'Technical & Website Data',
              detail: 'Browser type, device info, and pages visited to improve site performance.',
            },
          ].map(item => (
            <div
              key={item.label}
              className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80"
            >
              <p className="text-sm font-heading font-bold text-[#144E9A] mb-1">{item.label}</p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    number: '02',
    title: 'How We Use Your Information',
    shortTitle: 'How We Use Data',
    icon: Settings,
    content: (
      <>
        <p>
          Your information is used strictly for legitimate business purposes to deliver, certify,
          and support your solar, battery, or EV charging installation:
        </p>
        <ul className="not-prose mt-4 space-y-2.5">
          {[
            'Preparing tailored solar engineering designs, ROI projections, and transparent quotes.',
            'Scheduling site assessments and installations with SAA-accredited solar technicians.',
            'Submitting grid connection applications, meter upgrades, and government rebate claims.',
            'Registering manufacturer product warranties and providing ongoing system monitoring.',
            'Responding to your enquiries and meeting Australian legal and safety obligations.',
          ].map(point => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F38335] shrink-0 mt-1" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'third-party-disclosure',
    number: '03',
    title: 'Disclosure to Accredited Partners',
    shortTitle: 'Third-Party Disclosure',
    icon: Share2,
    content: (
      <>
        <p>
          Teck Solar never sells or rents your personal information. We share only the minimum
          required details with trusted partners directly involved in completing and certifying your
          system:
        </p>
        <ul>
          <li>
            Electricity distributors (DNSPs) and energy retailers for grid connection and export
            approvals.
          </li>
          <li>
            The Clean Energy Regulator and accredited STC agents for federal and state rebate
            processing.
          </li>
          <li>
            Tier-1 panel, inverter, battery, and EV charger manufacturers for warranty registration.
          </li>
          <li>
            Secure cloud hosting, form-delivery, and IT infrastructure providers bound by strict
            confidentiality.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'data-security',
    number: '04',
    title: 'Data Security & Retention',
    shortTitle: 'Security & Retention',
    icon: Lock,
    content: (
      <p>
        We apply industry-standard technical and organisational safeguards—including encrypted HTTPS
        transport, role-based access controls, and secure cloud infrastructure—to protect your
        personal information from misuse, interference, loss, or unauthorised access. We retain
        customer records only for as long as needed to deliver installations, honour long-term
        warranties, and satisfy Australian statutory record-keeping requirements.
      </p>
    ),
  },
  {
    id: 'cookies-analytics',
    number: '05',
    title: 'Cookies & Website Analytics',
    shortTitle: 'Cookies & Analytics',
    icon: Cookie,
    content: (
      <p>
        Our website uses essential browser storage and privacy-conscious analytics to ensure smooth
        navigation, remember quote form inputs, and understand which solar guides are most useful to
        Australian homeowners and businesses. You can manage or disable cookies in your browser
        settings at any time.
      </p>
    ),
  },
  {
    id: 'your-rights',
    number: '06',
    title: 'Access, Correction & Your Rights',
    shortTitle: 'Your Privacy Rights',
    icon: UserCheck,
    content: (
      <p>
        Under the <em>Privacy Act 1988 (Cth)</em> and the Australian Privacy Principles (APPs), you
        have the right to request access to the personal information we hold about you and to ask
        for corrections if any details are inaccurate, out of date, or incomplete. You may also opt
        out of marketing communications at any time by emailing our Privacy Officer.
      </p>
    ),
  },
  {
    id: 'policy-updates',
    number: '07',
    title: 'Updates to This Privacy Policy',
    shortTitle: 'Policy Updates',
    icon: RefreshCw,
    content: (
      <p>
        We may update this Privacy Policy periodically to reflect changes in our operations,
        technology, or Australian regulatory standards. Any revised version will be published on
        this page with an updated effective date.
      </p>
    ),
  },
  {
    id: 'contact-privacy',
    number: '08',
    title: 'Contact Us & Complaints',
    shortTitle: 'Contact & Complaints',
    icon: MessageSquare,
    content: (
      <>
        <p>
          If you have any questions about this Privacy Policy, wish to access or correct your
          personal information, or would like to raise a privacy concern, please contact our Privacy
          Officer:
        </p>
        <div className="not-prose mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <a
            href={`mailto:${contactDetails.email}`}
            className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#144E9A] hover:bg-[#144E9A]/5 transition-all"
          >
            <Mail className="w-5 h-5 text-[#144E9A] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email</p>
              <p className="text-sm font-semibold text-slate-900 break-all">
                {contactDetails.email}
              </p>
            </div>
          </a>
          <a
            href={`tel:${contactDetails.phoneRaw}`}
            className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#F38335] hover:bg-[#F38335]/5 transition-all"
          >
            <Phone className="w-5 h-5 text-[#F38335] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Phone</p>
              <p className="text-sm font-semibold text-slate-900">{contactDetails.phone}</p>
            </div>
          </a>
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <MapPin className="w-5 h-5 text-[#144E9A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Head Office
              </p>
              <p className="text-sm font-semibold text-slate-900">North Strathfield NSW 2137</p>
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm text-slate-500">
          If you are not satisfied with our response, you may contact the Office of the Australian
          Information Commissioner (OAIC) at{' '}
          <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">
            www.oaic.gov.au
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    document.title = 'Privacy Policy | Teck Solar';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    SECTIONS.forEach(sec => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Deep Navy Brand Hero with Solar Background Image */}
      <section className="relative bg-[#000000] text-white pt-28 pb-16 sm:pt-14 sm:pb-10 overflow-hidden">
        <img
          src="/images/banners/mission-solar.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs font-heading font-bold uppercase tracking-[0.18em] text-primary-300 mb-6">
              <ShieldCheck className="w-4 h-4 text-[#F38335]" aria-hidden="true" />
              <span>Australian Privacy Principles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-[1.08] mb-5">
              Privacy Policy
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-light leading-relaxed mb-6">
              Your trust powers everything we do. Here is how Teck Solar collects, protects, and
              uses your personal information under the{' '}
              <span className="text-white font-medium">Privacy Act 1988 (Cth)</span>.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs sm:text-sm font-medium text-slate-200">
              <span>Last Updated: {LAST_UPDATED}</span>
            </div>
          </div>

          {/* 3 At-a-Glance Privacy Highlights */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {HIGHLIGHTS.map(item => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F38335] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-heading font-bold text-white mb-1">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Sticky Left Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <nav
                aria-label="Privacy policy sections"
                className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-6 shadow-xs"
              >
                <p className="text-xs font-heading font-bold uppercase tracking-[0.18em] text-[#144E9A] mb-4">
                  On This Page
                </p>
                <ul className="space-y-1.5">
                  {SECTIONS.map(sec => {
                    const isActive = activeId === sec.id;
                    return (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#144E9A] text-white shadow-sm font-semibold'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          <span
                            className={`text-xs font-heading font-bold ${
                              isActive ? 'text-primary-300' : 'text-slate-400'
                            }`}
                          >
                            {sec.number}
                          </span>
                          <span className="truncate">{sec.shortTitle}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Quick Help Card */}
              <div className="bg-linear-to-br from-[#144E9A] to-brand-blue-800 text-white rounded-xl p-6 shadow-md">
                <p className="text-xs font-heading font-bold uppercase tracking-[0.18em] text-primary-300 mb-2">
                  Privacy Support
                </p>
                <h3 className="text-lg font-heading font-bold mb-2">Questions About Your Data?</h3>
                <p className="text-sm text-slate-200 leading-relaxed mb-5">
                  Reach our Privacy Officer directly to access, update, or remove your records.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F38335] hover:bg-primary-600 text-white text-sm font-heading font-bold transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            {/* Right Column Policy Cards */}
            <div className="lg:col-span-8 space-y-6">
              {SECTIONS.map(sec => {
                const Icon = sec.icon;
                return (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="bg-white rounded-xl border border-slate-200/80 p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex items-start sm:items-center gap-4 mb-5 pb-4 border-b border-slate-100">
                      <div className="w-11 h-11 rounded-2xl bg-[#144E9A]/10 text-[#144E9A] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-heading font-bold uppercase tracking-[0.2em] text-[#F38335]">
                          Section {sec.number}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-slate-900 leading-snug">
                          {sec.title}
                        </h2>
                      </div>
                    </div>

                    <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600 prose-ul:space-y-1.5 prose-a:text-[#144E9A] prose-a:font-semibold hover:prose-a:text-[#F38335]">
                      {sec.content}
                    </div>
                  </article>
                );
              })}

              {/* Bottom Navigation Card */}
              <div className="bg-white rounded-                                                                                   xl border border-slate-200/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#F38335]/10 text-[#F38335] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-heading font-bold text-slate-900">
                      Looking for our Terms &amp; Conditions?
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Review our service terms, warranties, and installation agreements.
                    </p>
                  </div>
                </div>
                <Link
                  to="/terms"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#144E9A] hover:bg-brand-blue-600 text-white text-sm font-heading font-bold transition-colors shrink-0"
                >
                  <span>Terms &amp; Conditions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
