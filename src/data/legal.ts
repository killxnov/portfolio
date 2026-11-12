export const legalPages = {
  legal: {
    title: "Legal notice",
    position: "01 / 03",
    lead: "Information about this independent local reconstruction.",
    sections: [
      [
        "operator",
        "Operator",
        "This project is an independent local interface study. It is not operated by Paligan or Weiss Group GmbH and does not provide access to their services. The official organisation’s information is available on its own website.",
      ],
      [
        "purpose",
        "Purpose of this website",
        "The application demonstrates the observable layout, responsive structure and interaction patterns of the public reference. It is intended for local visual and technical validation. No offer, investment recommendation or transaction is made through this reconstruction.",
      ],
      [
        "who-this-website-is-for",
        "Who this website is for",
        "This local study is for the person reviewing the implementation. References to investors and companies reproduce the subject of the interface; they do not establish an eligibility assessment, client relationship or invitation to invest.",
      ],
      [
        "risks-and-conflicts",
        "Risks and conflicts of interest",
        "The illustrative portfolio contains fictional data. Values, returns, fees and company names shown in the demonstration must not be used to make investment decisions. This project has no connection to an investor account or a financial ledger.",
      ],
      [
        "regulatory-status",
        "Regulatory status",
        "This reconstruction does not conduct regulated financial activity. It does not make representations about the regulatory status of the reference organisation. Consult the official website for information provided by that organisation.",
      ],
      [
        "use-of-content",
        "Use of content",
        "The page uses original CSS backgrounds and pointer-positioned lighting. Inter and IBM Plex Mono are distributed under their included open font licences; the headline uses the system Arial font. Article bodies and glossary definitions were newly written. The Paligan name identifies the reference and does not imply affiliation or permission to publish its materials.",
      ],
      [
        "liability",
        "Accuracy and liability",
        "Measurements describe the reference states observed during inspection. Layout and animation fidelity is limited by the documented font and media substitutions. The audit reports distinguish measured values from approximations and record the checks actually performed.",
      ],
      [
        "links",
        "Links to other websites",
        "Links marked as official open resources outside this local application. Email links open a mail client; the application does not send a message on your behalf. The demonstration portal contains no credential collection or account access.",
      ],
      [
        "governing-law",
        "Governing law and jurisdiction",
        "No transaction terms or governing-law agreement are established by this demonstration. Any use of an actual financial service is subject to its own documentation.",
      ],
    ],
  },
  privacy: {
    title: "Privacy policy",
    position: "02 / 03",
    lead: "How this local demonstration handles information.",
    sections: [
      [
        "controller",
        "Who is responsible",
        "This is a locally served interface study, not the official Paligan service. It does not connect to a client account. The person running the local development server controls its availability.",
      ],
      [
        "browsing",
        "When you browse this website",
        "Pages, fonts and the generated image are served from the local application. There are no analytics scripts, advertising trackers or remote font requests in the implementation. The server may produce ordinary local request and diagnostic logs.",
      ],
      [
        "correspondence",
        "When you write to us",
        "Contact links use the mailto protocol. Following one can open your chosen email application. This project does not receive, store or send the contents of any email. Review the recipient and message in your email application before sending.",
      ],
      [
        "portal",
        "When you use the client portal",
        "The local portal route is a clearly labelled demonstration. It provides no sign-in fields and collects no passwords, passkeys, payment information or client credentials. The real portal was excluded from the reconstruction.",
      ],
      [
        "legal-basis",
        "Legal basis",
        "No legal basis for processing actual client records is claimed. The implementation has no client database, account system or financial processing endpoint.",
      ],
      [
        "recipients",
        "Who else sees your data",
        "This application does not forward usage data to an analytics service. Visiting an external link is governed by the destination’s practices. Such sites are outside the scope of the local implementation.",
      ],
      [
        "transfers",
        "Transfers abroad",
        "The local application contains no integration designed to transfer personal records to a third party. Development tools and the environment in which the application is run have their own separate settings.",
      ],
      [
        "retention",
        "How long we keep it",
        "The selected colour theme is stored in your browser until it is changed or the site’s browser storage is cleared. The application creates no user profile. Server logs are controlled by the local runtime.",
      ],
      [
        "your-rights",
        "Your rights",
        "You can clear the theme preference using your browser’s site-data controls. Questions about records held by the official reference organisation should be directed to that organisation through its own verified channels.",
      ],
      [
        "changes",
        "Changes to this policy",
        "This notice describes the implementation delivered with this local study. If analytics, hosting, forms or other services are later introduced, the notice should be reviewed to reflect those changes.",
      ],
    ],
  },
  cookies: {
    title: "Cookie policy",
    position: "03 / 03",
    lead: "This local interface uses no cookies. A colour preference is kept in browser storage.",
    sections: [
      [
        "website",
        "This website",
        "The local application does not set authentication, tracking or advertising cookies. It stores a single preference, paligan-study-theme, in localStorage so the light, dark or system selection can persist between visits. This value stays in the browser and is not sent to an analytics service.",
      ],
      [
        "portal",
        "The client portal",
        "The local portal is a demonstration page without authentication. It does not set a session cookie, verify an identity or connect to the official client portal. Policies for an actual service must be read at that service’s own verified address.",
      ],
      [
        "managing",
        "Managing cookies",
        "Use your browser’s site-data controls to clear the stored colour preference. The interface defaults to its light theme when no preference is present. Blocking localStorage may prevent persistence, while the page remains readable. For more details about this implementation, read the local privacy notice.",
      ],
    ],
  },
} as const;
