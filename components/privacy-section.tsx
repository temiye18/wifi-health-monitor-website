import { GUARANTEES } from '@/constants';

export default function PrivacySection() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="px-3 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-panel bg-surface px-5 py-20 shadow-card ring-1 ring-line sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 id="privacy-title" className="text-hero font-semibold font-stretch-semi-expanded text-ink">
              Your data.
              <br />
              Your machine.
              <br />
              <span className="text-ink-3">Period.</span>
            </h2>
            <p className="mt-8 max-w-lg text-lead text-ink-3">
              We built this app because we wanted WiFi insights for ourselves, not because we wanted your data.
              Every reading lives in one SQLite file on your own PC:
            </p>
            <p className="mt-5 inline-block rounded-xl bg-subtle px-4 py-3 font-mono text-sm text-ink ring-1 ring-line">
              %APPDATA%\WiFiHealthMonitor\
            </p>
          </div>

          <dl className="divide-y divide-line border-y border-line lg:col-span-5">
            {GUARANTEES.map((guarantee) => (
              <div key={guarantee.title} className="py-5">
                <dt className="text-lg font-semibold tracking-tight text-ink">{guarantee.title}</dt>
                <dd className="mt-1 text-base text-ink-3">{guarantee.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
