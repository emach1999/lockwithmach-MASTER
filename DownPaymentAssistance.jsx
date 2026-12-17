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

const programSource = "https://www.uwm.com/loan-products?down-payment-assistance-dpa-programs=";
const assistanceExamples = [250000, 300000, 350000, 400000, 450000, 500000];
const dollars = (value) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
}).format(value);

const dpaQuestions = [
  ["What is down payment assistance in Texas?",
    "Down payment assistance (DPA) helps eligible buyers cover part or all of their required down payment and, depending on the program, some closing costs. Programs may be structured as grants, forgivable loans, deferred loans or repayable second mortgages."],
  ["How does three-year forgivable down payment assistance work?",
    "One FHA option available through UWM provides 3.5% assistance as a second mortgage that may be forgiven after three years if all program conditions are satisfied. It is not an upfront grant. Before closing, we will review the actual forgiveness requirements and what happens if you sell, refinance or otherwise do not meet those requirements."],
  ["Do I have to be a first-time homebuyer or meet an income limit?",
    "Not for the featured UWM FHA assistance option. Other Texas DPA programs may have first-time buyer, income, purchase-price or education requirements. All borrowers must still meet applicable mortgage qualifications."],
  ["What credit score do I need?",
    "The featured FHA DPA option has a published minimum FICO score of 600. A score alone does not guarantee approval; the lender must also evaluate income, debts, credit history, the property and other underwriting requirements."],
  ["Can down payment assistance eliminate every cost of buying a home?",
    "Not necessarily. Closing costs, prepaid expenses, escrow deposits, mortgage insurance and other costs may still apply. We will compare your estimated cash to close, monthly payment and long-term costs with and without assistance."],
  ["Can I combine assistance with seller concessions?",
    "Potentially. Seller credits may cover certain eligible costs within the applicable guidelines. We will check whether the assistance, loan type and proposed concessions can be combined for your particular transaction."],
  ["Can you search programs in Frisco, Prosper, McKinney or Celina?",
    "Yes. I work with homebuyers across North DFW and throughout Texas. Send me a property address, city or ZIP code to start a personalized search. A full property address and additional borrower details may be needed to confirm possible matches."],
];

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
            Texas Down Payment Assistance
            <span>Let&apos;s Search Your Options.</span>
          </h1>

          <p className="dpa-hero-intro">
            Not sure you have enough saved to buy a home? I help buyers in Frisco,
            Prosper, McKinney, Celina and across Texas explore down payment
            and closing-cost assistance, including a new FHA option that may
            be forgiven after three years.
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

          <p className="dpa-highlight-label">FEATURED FHA ASSISTANCE OPTION</p>

          <h2>3.5% Assistance That May Be Forgiven After Three Years</h2>

          <p>
            Qualified buyers may be able to use this assistance from United
            Wholesale Mortgage (UWM) toward their down payment on a primary
            home purchase. It is a second mortgage, not a grant; forgiveness
            depends on meeting the program requirements.
          </p>
        </aside>
      </section>

      <section className="dpa-featured reveal-section" aria-labelledby="dpa-featured-title">
        <div className="dpa-section-heading">
          <h2 id="dpa-featured-title">Explore the New FHA Down Payment Assistance Option</h2>
          <p>
            Introduced by UWM on December 9, 2026, this option is available in
            Texas for eligible primary residence purchases. Compare it with
            other assistance and standard financing before choosing a loan.
          </p>
        </div>

        <div className="dpa-featured-grid">
          <div className="dpa-program-details">
            <h3>Program highlights</h3>
            <dl className="dpa-program-facts">
              <div><dt>3.5%</dt><dd>Potential assistance, based on the lower of purchase price or appraised value</dd></div>
              <div><dt>3 years</dt><dd>Forgiveness may be available if all conditions are met</dd></div>
              <div><dt>600+</dt><dd>Published minimum FICO score for this option</dd></div>
              <div><dt>Repeat buyers</dt><dd>No first-time buyer restriction or program-specific area median income limit</dd></div>
            </dl>
            <p className="dpa-program-note">
              This is a second lien, not free money at closing. The lender also offers
              repayable assistance options. We will compare the first mortgage,
              second lien, mortgage insurance, cash needed and forgiveness or repayment
              requirements. Program terms and availability may change.
            </p>
            <a className="dpa-source-link" href={programSource} target="_blank" rel="noopener noreferrer">
              UWM published program information
            </a>
          </div>

          <div className="dpa-example-card">
            <h3>What could 3.5% assistance look like?</h3>
            <p>Illustrative assistance amounts if the appraisal is at least the purchase price.</p>
            <table className="dpa-examples">
              <thead><tr><th scope="col">Home price</th><th scope="col">Potential assistance</th></tr></thead>
              <tbody>
                {assistanceExamples.map((price) => (
                  <tr key={price}>
                    <td>{dollars(price)}</td>
                    <td>{dollars(price * 0.035)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="dpa-example-note">
              Examples are not loan quotes or eligibility determinations. Closing costs
              and other expenses may still apply.
            </p>
          </div>
        </div>
        <div className="dpa-featured-action">
          <a className="button button-gold" href="#dpa-search">Explore My DPA Options</a>
        </div>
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
              UWM&apos;s broker eligibility tool searches a nationwide catalog of more
              than 700 DPA programs. I&apos;ll narrow potential matches using the
              property address and relevant borrower details.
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
            Texas city or ZIP code you&apos;re considering. I&apos;ll use the broker
            lookup tool and other available resources to research possible
            options and follow up personally. This form requests a review;
            it does not produce instant eligibility results.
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
            <form action={formEndpoint} method="post" onSubmit={handleSubmit}>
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

      <section className="dpa-faq-section reveal-section" aria-labelledby="dpa-faq-title">
        <div className="dpa-section-heading">
          <h2 id="dpa-faq-title">Texas Down Payment Assistance FAQs</h2>
        </div>
        <div className="dpa-faq-list">
          {dpaQuestions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <p className="dpa-related">
            Learn more about <a href="/fha-loans">FHA loans</a>, <a href="/first-time-homebuyers">first-time homebuyer financing</a> or estimate your <a href="/closing-cost-calculator">cash to close</a>.
          </p>
          <a className="button button-primary" href="#dpa-search">Request My Free DPA Search</a>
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
