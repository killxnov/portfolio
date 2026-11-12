"use client";
import { useState } from "react";
import { Section, SpecGrid, TextLink } from "./ui";
const roles = [
  {
    name: "Investor",
    body: "An investor sees every position they hold through the firm, marked at the latest valuation, with what they put in, what it is worth today and what has already come back to them. Amounts read in the currency of each investment or in their own.",
  },
  {
    name: "Deal partner",
    body: "A deal partner runs their own deals on the platform. They publish the opportunity, follow indications and commitments as they arrive, and see the share of fees each investment earns them, both what has been paid and what the terms still have to deliver.",
  },
  {
    name: "Introducer",
    body: "An introducer registers the investors they bring to the firm and follows each one through to onboarding. They see the fee share their introductions earn, with statements and a record of every payout, and nothing of anyone else’s.",
  },
  {
    name: "Firm",
    body: "The firm runs its book from the same records, down to where each fee goes. Because every other view is drawn from them, a fee set here is the fee an investor is charged and the share a partner sees.",
  },
];
const positions = [
  ["Arcturus Grid", "Seed", "EUR 50’000", "160’000", "3.20 ×"],
  ["Corvid Security", "Series A", "GBP 80’000", "211’130", "2.64 ×"],
  ["Halden Health", "Seed", "EUR 60’000", "35’455", "0.59 ×"],
];
export function Portfolio({ role = 0 }: { role?: number }) {
  return (
    <div className="portfolio-card">
      <div className="card-heading mono">
        <span>
          {
            [
              "Portfolio · CHF",
              "Your deals · CHF",
              "Introductions · CHF",
              "Firm overview · CHF",
            ][role]
          }
        </span>
        <span>Marked 30 Jun 2026</span>
      </div>
      <div className="portfolio-stats">
        <div>
          <span>{role === 2 ? "Introduced" : "Invested"}</span>
          <strong>{["455’070", "320’000", "12", "1’285’070"][role]}</strong>
        </div>
        <div>
          <span>{role === 2 ? "Fee share" : "Value"}</span>
          <strong>{["804’892", "507’297", "25’365", "2’104’892"][role]}</strong>
          <small>204’989 realised</small>
        </div>
        <div>
          <span>{role === 2 ? "Paid" : "Performance"}</span>
          <strong>{role === 2 ? "8’500" : "76.9%"}</strong>
          <small>349’822 gain</small>
        </div>
      </div>
      <svg
        className="portfolio-chart"
        viewBox="0 0 800 210"
        preserveAspectRatio="none"
        role="img"
        aria-label="Illustrative portfolio value rising from 2022 to 2026"
      >
        <defs>
          <linearGradient id={`chart-area-${role}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--accent)" stopOpacity=".15" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 70, 120, 170, 209].map((y) => (
          <path
            key={y}
            d={`M0 ${y}H800`}
            stroke="var(--line)"
            strokeWidth="1"
          />
        ))}
        <path
          d="M0 190L70 180L140 170L190 145L260 144L330 126L380 112L460 105L530 78L590 90L660 43L730 29L800 8V210H0Z"
          fill={`url(#chart-area-${role})`}
        />
        <path
          d="M0 190L70 180L140 170L190 145L260 144L330 126L380 112L460 105L530 78L590 90L660 43L730 29L800 8"
          stroke="var(--accent)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 195L150 175L280 160L450 145L610 122L800 110"
          stroke="var(--muted)"
          strokeWidth="1"
          strokeDasharray="4 5"
          fill="none"
        />
      </svg>
      <div className="chart-years mono">
        {["2022", "2023", "2024", "2025", "2026"].map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
      <div className="chart-legend">
        <span>― Value</span>
        <span>┄ Paid in</span>
      </div>
      <table>
        <caption className="sr-only">Illustrative recent positions</caption>
        <thead>
          <tr>
            <th scope="col">Company</th>
            <th scope="col">Invested</th>
            <th scope="col">Value</th>
            <th scope="col">Multiple</th>
          </tr>
        </thead>
        <tbody>
          {positions.map(([name, stage, invested, value, multiple]) => (
            <tr key={name}>
              <td>
                {name}
                <br />
                <small>{stage}</small>
              </td>
              <td>{invested}</td>
              <td>{value}</td>
              <td>{multiple}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="platform-stage full">
      <p className="fictional">Illustrative, fictional data</p>
      {children}
    </div>
  );
}
function RoleShowcase() {
  const [active, setActive] = useState(0);
  return (
    <div className="role-showcase full">
      <div className="role-tabs" role="tablist" aria-label="Platform roles">
        {roles.map((r, i) => (
          <button
            key={r.name}
            id={`role-${i}`}
            role="tab"
            aria-selected={active === i}
            aria-controls="role-panel"
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              let next = active;
              if (e.key === "ArrowRight" || e.key === "ArrowDown")
                next = (active + 1) % 4;
              else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                next = (active + 3) % 4;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = 3;
              else return;
              e.preventDefault();
              setActive(next);
              document.getElementById(`role-${next}`)?.focus();
            }}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            {r.name}
          </button>
        ))}
        <p>{roles[active].body}</p>
      </div>
      <div role="tabpanel" id="role-panel" aria-labelledby={`role-${active}`}>
        <Stage>
          <Portfolio role={active} />
        </Stage>
      </div>
    </div>
  );
}
function InvestorShowcase() {
  const [year, setYear] = useState("All years");
  return (
    <Stage>
      <div className="investor-cards">
        <div className="portfolio-card">
          <div className="card-heading mono">
            <span>Opportunity</span>
            <span>Open until 17 Nov</span>
          </div>
          <h3>Tessellate Robotics Series A</h3>
          <p className="mono">Series A · Germany · Robotics, Logistics</p>
          <p style={{ marginTop: 20 }}>
            Vision-guided picking cells for mid-sized warehouses, leased per
            pick rather than sold outright.
          </p>
          <p className="mono" style={{ marginTop: 28 }}>
            Data room
          </p>
          <ul className="demo-files">
            {[
              "Investment memorandum",
              "Term sheet",
              "Financials, first half of 2026",
              "Cap table after the round",
            ].map((x) => (
              <li key={x}>
                {x}
                <span>PDF</span>
              </li>
            ))}
          </ul>
          <p className="mono">EUR 25’000 · illustrative indication</p>
        </div>
        <div className="portfolio-card">
          <div className="card-heading mono">
            <span>Capital account</span>
            <select
              aria-label="Capital account year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              {["All years", "2026", "2025", "2024", "2023", "2022"].map(
                (y) => (
                  <option key={y}>{y}</option>
                ),
              )}
            </select>
          </div>
          <table>
            <caption className="sr-only">
              Fictional capital account {year}
            </caption>
            <thead>
              <tr>
                {["Currency", "Paid in", "Fees", "Received"].map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["EUR", "185’000", "15’425", "160’000"],
                ["CHF", "150’000", "9’750", "0"],
                ["GBP", "80’000", "5’853", "0"],
              ].map((row, i) => (
                <tr key={row[0]}>
                  {row.map((v, j) => (
                    <td key={j}>
                      {year === "All years" || j === 0
                        ? v
                        : i === 0
                          ? "25’000"
                          : "0"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Notifications</h3>
          <ul className="audit-log">
            {[
              ["Today", "New opportunity", "Tessellate Robotics Series A"],
              ["Mon", "Commitment acknowledged", "Meridian Treasury Seed CLA"],
              ["12 Oct", "Position recorded", "Arcturus Grid, Seed"],
            ].map(([day, title, detail]) => (
              <li key={title}>
                <span>{day}</span>
                <div>
                  <strong>{title}</strong>
                  <br />
                  <span>{detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Stage>
  );
}
export function Platform() {
  return (
    <>
      <div id="top" />
      <header className="platform-hero container">
        <p className="mono">Paligan Platform</p>
        <h1 className="page-title">Every side of the deal, in one place</h1>
        <p className="feature-lead">
          Investors, deal partners and introducers sign in to the same records,
          and each of them sees the part of a deal that concerns them whenever
          they want to look.
        </p>
        <Stage>
          <Portfolio />
        </Stage>
      </header>
      <Section
        id="portal-roles"
        number="01"
        title="Roles"
        statement="One deal, seen from each side."
        body="A deal brings together the investors who fund it, the deal partner who may lead it alongside the firm, and the introducer who brought some of those investors to the firm. Each sees their part of it, worked out from the same records, so what one party reads always agrees with what the others read."
      >
        <RoleShowcase />
        <p className="section-body body-copy">
          Two further roles complete the model. A delegate reads the accounts of
          the investors who appoint them but can never indicate, commit or sign
          for them, while the firm’s own team sees the book as far as their
          permissions allow.
        </p>
      </Section>
      <Section
        id="portal-investors"
        number="02"
        title="Investors"
        statement="Investors see what they hold, and what is coming, before they think to ask."
        body="An opportunity arrives with its data room, and an indication reaches the firm the moment it is made. Once the money is in, the capital account records every payment into and out of each vehicle, and a notification follows each step that concerns the investor."
      >
        <InvestorShowcase />
      </Section>
      <Section
        id="portal-security"
        number="03"
        title="Security"
        statement="Access is narrow by design, and every change leaves a trace."
      >
        <SpecGrid
          items={[
            {
              label: "Sign-in",
              title: "Passkeys",
              body: "Held on the person’s own device, and required of everyone who administers the platform.",
            },
            {
              label: "Changes",
              title: "Audit log",
              body: "Fee terms, positions and access each record who changed them and when.",
            },
            {
              label: "Data",
              title: "Zurich",
              body: "The records are kept in Switzerland, and the platform runs in Frankfurt.",
            },
          ]}
        />
        <Stage>
          <div className="portfolio-card">
            <div className="card-heading mono">
              <span>Audit log · illustrative records</span>
              <span>Today</span>
            </div>
            <ul className="audit-log">
              {[
                [
                  "08:14",
                  "Changed fee terms",
                  "Arcturus Grid, management fee 2.00% to 1.75%",
                ],
                [
                  "08:02",
                  "Granted read access",
                  "Delegate reads for an appointed investor",
                ],
                ["07:51", "Signed in with a passkey", "MacBook Pro, Zurich"],
                [
                  "07:40",
                  "Recorded a position",
                  "Corvid Security, Series A, GBP 80’000",
                ],
              ].map(([time, title, detail]) => (
                <li key={time}>
                  <span>{time}</span>
                  <div>
                    <strong>{title}</strong>
                    <br />
                    <span>{detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Stage>
      </Section>
      <Section
        id="portal-connectivity"
        number="04"
        title="Connectivity"
        statement="The platform works with the tools the firm already uses."
        body="Mail and meetings from Google Workspace and Microsoft 365 are filed against the right contacts, and HubSpot stays in step in both directions. An AI assistant connects through MCP and works under the same rules as the person who allowed it, while a documented REST API and webhooks let any other system follow the book as it changes."
      >
        <div
          className="connectivity-map full"
          role="figure"
          aria-label="Platform integrations, illustrative only"
        >
          <ul>
            {[
              ["Google Workspace", "Gmail and Calendar"],
              ["Microsoft 365", "Outlook mail and calendar"],
              ["HubSpot", "Kept in step both ways"],
              ["Excel", "Workbooks and CSV, in and out"],
            ].map(([title, detail]) => (
              <li key={title}>
                {title}
                <small>{detail}</small>
              </li>
            ))}
          </ul>
          <div className="connectivity-center">
            Platform
            <small>
              The firm’s book
              <br />
              One set of records
            </small>
          </div>
          <ul>
            {[
              ["AI assistants", "Through MCP"],
              ["REST API", "OpenAPI, keys and OAuth"],
              ["Webhooks", "Each change as it happens"],
              ["Mac and iPhone", "The native apps"],
            ].map(([title, detail]) => (
              <li key={title}>
                {title}
                <small>{detail}</small>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section
        id="portal-origins"
        number="05"
        title="Built in house"
        statement="We designed and developed the platform in house, for the web, Mac and iPhone."
        body="The web app and the native apps read from the same records, so an investor sees the same figures at a desk as on a phone. We build it ourselves because the questions investors ask of a small deal manager are specific, and when one asks something the platform cannot yet show, the answer usually becomes part of it."
      >
        <Stage>
          <Portfolio />
        </Stage>
      </Section>
      <Section
        id="portal-demo"
        number="06"
        title="Demo"
        statement="See the platform from your side of a deal."
        body="The demo holds fictional companies and investors, and it opens in each of these roles. The local reconstruction provides these illustrations without authentication or access to a real account."
      >
        <div className="section-content">
          <TextLink href="mailto:hello@paligan.com?subject=Platform%20demo">
            Request a demo
          </TextLink>
          <span style={{ display: "inline-block", width: 32 }} />
          <TextLink href="/portal">Demonstration portal</TextLink>
        </div>
      </Section>
    </>
  );
}
