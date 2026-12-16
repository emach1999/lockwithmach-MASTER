import { useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  Home,
  MapPin,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";

const formEndpoint = "https://formspree.io/f/mbgrkjwa";

function DownPaymentAssistance() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSubmitted(true);
      form.reset();
    } catch {
      alert(
        "Something went wrong while sending your request. Please call or text Eric at (214) 683-9034."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="dpa-page">
      <section className="dpa-hero">
        <div className="dpa-hero-copy">
          <p className="eyebrow">TEXAS DOWN PAYMENT ASSISTANCE</p>

          <h1>
            Not Sure You Have Enough Saved?
            <span>Let&apos;s Search Your Options.</span>
          </h1>

          <p className="dpa-hero-intro">
            Down payment and closing-cost assistance programs may help make a
            home purchase possible sooner. I can research programs available
            for a Texas property or community and help you understand which
            options may fit your situation.
          </p>

          <div className="dpa-hero-actions">
            <a className="button button-gold" href="#dpa-search">
              Request My Free DPA Search
            </a>

            <a className="dpa-text-link" href="tel:2146839034">
              Call or text Eric: (214) 683-9034
            </a>
          </div>
        </div>

        <aside className="dpa-highlight-card" aria-label="Program highlights">
          <div className="dpa-highlight-icon">
            <Home size={34} />
          </div>

          <p className="dpa-highlight-label">PROGRAM OPTIONS MAY INCLUDE</p>

          <h2>Assistance That May Be Forgivable After Three Years</h2>

          <p>
            Eligibility, forgiveness requirements, assistance amounts, rates,
            repayment terms, and program availability vary. I&apos;ll help you
            compare the complete financing picture—not just the assistance.
          </p>
        </aside>
      </section>

      <section className="dpa-benefits reveal-section">
        <div className="dpa-section-heading">
          <p className="eyebrow">A SMARTER PLACE TO START</p>
          <h2>Assistance Programs Are Not One-Size-Fits-All.</h2>
          <p>
            The available programs can change based on the property location,
            household income, loan type, purchase price, and other eligibility
            requirements. A personalized search gives us a more useful place
            to begin.
          </p>
        </div>

        <div className="dpa-benefit-grid">
          <article>
            <MapPin size={30} />
            <h3>Location-Based Search</h3>
            <p>
              I&apos;ll research assistance programs associated with the Texas
              property address or community you&apos;re considering.
            </p>
          </article>

          <article>
            <Search size={30} />
            <h3>Options Reviewed</h3>
            <p>
              We&apos;ll look beyond the headline benefit to understand potential
              costs, repayment terms, and qualification requirements.
            </p>
          </article>

          <article>
            <ShieldCheck size={30} />
            <h3>A Complete Game Plan</h3>
            <p>
              Assistance works best when it supports an affordable payment and
              a financing strategy that fits your long-term goals.
            </p>
          </article>
        </div>
      </section>

      <section className="dpa-market-section reveal-section">
        <div>
          <p className="eyebrow">DPA + NEGOTIATING OPPORTUNITY</p>
          <h2>A Powerful Combination for the Right Buyer.</h2>
        </div>

        <div>
          <p>
            When buyers have negotiating leverage, seller concessions may help
            with allowable closing costs or other financing strategies. Pairing
            those opportunities with an eligible assistance program could make
            the path to homeownership more manageable.
          </p>

          <p className="dpa-note">
            Seller concessions and program benefits are subject to applicable
            loan guidelines and cannot exceed permitted limits.
          </p>
        </div>
      </section>

      <section className="dpa-search-section reveal-section" id="dpa-search">
        <div className="dpa-search-copy">
          <p className="eyebrow">FREE DPA PROGRAM SEARCH</p>
          <h2>Tell Me Where You&apos;re Looking.</h2>
          <p>
            Share a property address if you have one, or simply tell me the
            Texas city or ZIP code you&apos;re considering. I&apos;ll research potential
            assistance options and follow up personally.
          </p>

          <ul className="dpa-check-list">
            <li><CheckCircle2 size={20} /> No application required to request a search</li>
            <li><CheckCircle2 size={20} /> No credit inquiry</li>
            <li><CheckCircle2 size={20} /> No Social Security number needed</li>
          </ul>
        </div>

        <div className="dpa-form-card">
          {submitted ? (
            <div className="dpa-success" role="status">
              <BadgeCheck size={54} />
              <h2>Your DPA Search Request Was Sent.</h2>
              <p>
                Thanks! Eric will review the information and follow up with you
                personally about possible next steps.
              </p>
              <button type="button" onClick={() => setSubmitted(false)}>
                Submit Another Search
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="hidden"
                name="_subject"
                value="New Down Payment Assistance Search Request"
              />
              <input type="hidden" name="inquiry_type" value="DPA Program Search" />

              <div className="dpa-form-grid">
                <label>
                  <span>Name *</span>
                  <input type="text" name="name" autoComplete="name" required />
                </label>

                <label>
                  <span>Phone *</span>
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>

                <label className="dpa-full-field">
                  <span>Email *</span>
                  <input type="email" name="email" autoComplete="email" required />
                </label>

                <label className="dpa-full-field">
                  <span>Property address, city, or ZIP code *</span>
                  <input
                    type="text"
                    name="property_location"
                    placeholder="Example: Frisco, TX 75035"
                    required
                  />
                </label>

                <label>
                  <span>Estimated purchase price</span>
                  <input
                    type="text"
                    name="estimated_purchase_price"
                    inputMode="numeric"
                    placeholder="Example: $400,000"
                  />
                </label>

                <label>
                  <span>Household size</span>
                  <input type="number" name="household_size" min="1" max="20" />
                </label>

                <label>
                  <span>Estimated annual household income</span>
                  <input
                    type="text"
                    name="estimated_household_income"
                    inputMode="numeric"
                    placeholder="An estimate is fine"
                  />
                </label>

                <label>
                  <span>First-time homebuyer?</span>
                  <select name="first_time_homebuyer" defaultValue="">
                    <option value="">Select one</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Not sure">Not sure</option>
                  </select>
                </label>

                <label className="dpa-full-field">
                  <span>Anything else I should know?</span>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Share your timeframe or any questions you have."
                  />
                </label>
              </div>

              <p className="dpa-privacy-note">
                Please do not enter a Social Security number, bank account
                information, or upload financial documents through this form.
              </p>

              <button className="dpa-submit-button" type="submit" disabled={submitting}>
                <Send size={18} />
                {submitting ? "Sending..." : "Search for Potential DPA Programs"}
              </button>

              <p className="dpa-form-disclosure">
                By submitting this form, you agree that Eric Mach may contact
                you regarding your mortgage inquiry. This request is not a loan
                application, credit inquiry, approval, or commitment to lend.
              </p>
            </form>
          )}
        </div>
      </section>

      <section className="dpa-disclosure reveal-section">
        <h2>Important Program Information</h2>
        <p>
          Down payment assistance programs are subject to change and may have
          income limits, purchase-price limits, occupancy requirements,
          geographic restrictions, homebuyer education requirements, minimum
          credit standards, repayment provisions, or other conditions. Not all
          borrowers or properties will qualify. Any program identified through
          this search must be verified at the time of application.
        </p>
      </section>
    </main>
  );
}

export default DownPaymentAssistance;
