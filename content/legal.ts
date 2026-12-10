import { site } from "@/config/site";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export const legalUpdated = "10 December 2026";

export function privacySections(): LegalSection[] {
  const name = site.name;
  return [
    {
      id: "what-this-notice-covers",
      heading: "What this notice covers",
      paragraphs: [
        `This notice describes the personal information the ${name} website collects and what the application does with it. It is written from the software that is running, including the review form, the contact form, and the private staff register.`,
      ],
    },
    {
      id: "information-you-provide",
      heading: "Information you provide",
      paragraphs: [
        "On the review form we collect your name, email address, and phone number if you choose to give one. We also collect the project state and city or area, the residential project type, the project stage, what you want the review to settle, and any scope or current-budget note the form asks for at that stage.",
        "You may upload contractor quotations, drawings, itemised breakdowns, invoices, payment records, and other cost records. The form records the file name, the role you assigned, the type, and the file itself.",
        "On the contact form we collect your name, email address, phone number if you provide one, the enquiry category you choose, and your message.",
        "The website does not ask for payment card numbers, bank account numbers, or government identity numbers.",
      ],
    },
    {
      id: "how-information-is-used",
      heading: "How information is used",
      paragraphs: [
        "A review submission is used to check whether a quote review or budget-tracking proposal can be offered and, if you accept a proposal, to carry out that review. An enquiry is used to read and reply to the message you sent.",
        "Your documents and contact details are not published on the public pages. The confirmation page after a review request shows the reference and the time it was saved. It does not show your email address or your files.",
      ],
    },
    {
      id: "artificial-intelligence",
      heading: "Artificial intelligence",
      paragraphs: [
        "This application does not send your documents, messages, or contact details to an artificial intelligence provider. They are not used to train a model from this website.",
        "A report you receive after accepting a proposal is a professional quantity surveyor’s review of the documents named in that proposal. The sample report and the sample budget on this site are illustrative. They are not an analysis of a customer’s files, and they are not produced by sending those pages to a model.",
      ],
    },
    {
      id: "storage-and-access",
      heading: "Storage, access, and confidentiality",
      paragraphs: [
        "When private storage is enabled, a saved review and its files are written to a private store on the server that runs this site. Stored files use generated names. They are not served as public pages. Downloading one requires a signed-in staff session.",
        "Enquiries are written to a separate private store on the same server. There is no customer login. People who can sign in to the staff register with the server access token can read saved requests, download submitted files, and read enquiries.",
        "The application does not add a separate encryption product around those stored files. This notice does not describe the disks or the network of a particular host.",
      ],
    },
    {
      id: "sharing",
      heading: "Sharing and disclosure",
      paragraphs: [
        "The application does not sell personal information. It is not connected to an analytics service, an advertising network, a payment provider, an email delivery service, or an artificial intelligence provider, so it does not pass your submission to those services.",
        "Information may have to be disclosed where a law requires it. No other routine disclosure is built into the site.",
      ],
    },
    {
      id: "payments",
      heading: "Payments",
      paragraphs: [
        "This website does not collect or store payment card data. If you accept a proposal, the fee is arranged outside this application. A pending payment is not recorded here as a completed payment.",
      ],
    },
    {
      id: "retention",
      heading: "Retention and deletion",
      paragraphs: [
        "The application does not delete saved requests or enquiries on a timer. A record remains in the private store until it is removed from that store.",
        "You can ask for access, correction, or deletion through the contact page. Include the reference if you have one. The message is saved as an enquiry. Deletion is complete when the record has been removed, not when the form is submitted.",
      ],
    },
    {
      id: "cookies",
      heading: "Cookies",
      paragraphs: [
        "Public pages do not set analytics or advertising cookies.",
        "A person who signs in to the staff register receives an httpOnly cookie named sb_staff. It is used only to recognise that staff session. It uses SameSite=Lax, lasts 12 hours, is limited to this site, and is marked Secure when the site is running in production. It is not placed on ordinary visits to the public pages.",
      ],
    },
    {
      id: "transfers",
      heading: "International transfers",
      paragraphs: [
        "The application code does not transfer personal data to a third-party analytics, payment, email, or artificial intelligence service.",
      ],
    },
    {
      id: "rights",
      heading: "Your rights under Nigerian law",
      paragraphs: [
        "The Nigeria Data Protection Act 2023 gives people rights over their personal data. Those rights include requesting access, correction, and deletion, asking for a restriction, and objecting to certain processing. You may also complain to the Nigeria Data Protection Commission.",
        "To make a request to us, use the contact page and say what you are asking for. This page does not turn that form into an automatic fulfilment of the request.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this notice",
      paragraphs: [
        `If this notice changes, the new version will replace this page and the date below will change. The date of this version is ${legalUpdated}.`,
      ],
    },
  ];
}

export function termsSections(): LegalSection[] {
  const name = site.name;
  return [
    {
      id: "the-service",
      heading: "The service",
      paragraphs: [
        `${name} helps homeowners understand residential construction costs. You can submit a contractor quotation, drawings, or records from a build that is already underway, and you can read an illustrative sample report and an illustrative budget.`,
        "A review request is a request for a proposal. After the documents are checked, the proposal names the scope, the fee, and the turnaround for that request. The review that follows, if you accept, is a quantity surveyor’s review of the documents named in that proposal.",
        "This website does not itself issue that proposal, take payment, send email, or produce a customer report from an automated model. The sample report and the sample budget are illustrations. They are not a client project and not a price for a real building.",
      ],
    },
    {
      id: "your-responsibilities",
      heading: "Your responsibilities",
      paragraphs: [
        "You are responsible for the accuracy and completeness of what you send, and for having the right to share it. Missing or unreadable pages can be requested later under the same reference. A review covers the documents that are legible and named in the proposal you accept.",
        "If you have drawings and no quotation, that is a pre-tender cost plan. It is scoped separately from a quote review.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "Acceptable use",
      paragraphs: [
        "Use the forms for a genuine construction enquiry or review request. Do not upload executables, malware, or files you are not entitled to share. The review form accepts PDF, JPEG, PNG, and XLSX within the limits shown on the form, and it refuses files that do not match those types.",
        "Do not attempt to open the staff register, another person’s submission, or a stored file without authorisation. Do not use the forms to send unlawful content.",
      ],
    },
    {
      id: "analysis",
      heading: "Analysis and professional review",
      paragraphs: [
        "Artificial intelligence does not replace a quantity surveyor. This website does not publish an automatic estimate, and it does not send uploaded files to an AI model.",
        "Findings in a report you receive are part of the professional review described in the proposal you accepted. They depend on the documents supplied. The sample findings show the report format. They are not a finding about your project.",
      ],
    },
    {
      id: "cost-figures",
      heading: "Cost figures and assumptions",
      paragraphs: [
        "A quoted total, an allowance range, and a projected cost to complete are calculations from the information available. They are not a guaranteed final construction cost.",
        "Unpriced work is not treated as zero. An approved change is counted once. A proposed change stays off the forecast until it is approved and reviewed. An item with no supported price stays visible as unknown.",
        "The illustrative sample uses one four-bedroom house so the arithmetic can be checked. Its exclusions, including the example of statutory approvals and external utility connections, are examples for that sample. They are not a universal list.",
      ],
    },
    {
      id: "proposals-and-payment",
      heading: "Proposals, payment, and cancellation",
      paragraphs: [
        "There is no price list and no subscription on this website. You pay only if you accept the proposal for that request. Another quotation, a site visit, or a revised drawing is scoped separately. A pending payment is not a completed payment.",
        "This website does not collect the fee. The fee, when it is due, and what happens if you cancel are written in the proposal you accept. This page does not replace that proposal.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "Intellectual property",
      paragraphs: [
        `The site, the sample text, and the courtyard diagram belong to ${name}. You may read the sample on this website. It is not a licence to present that sample as a report on a real project.`,
        "Documents you upload remain yours. Sending them allows them to be stored for the request and, if you accept a proposal, used for the review that proposal describes.",
      ],
    },
    {
      id: "confidentiality",
      heading: "Confidentiality",
      paragraphs: [
        "Submissions are not published on the public site. Access to saved files and enquiries is limited to the staff session described in the privacy notice. Do not send a document you cannot share for that purpose.",
      ],
    },
    {
      id: "limits",
      heading: "Limits of the service",
      paragraphs: [
        `${name} is not your contractor, architect, engineer, or lawyer, and it is not a marketplace for hiring one. A report can miss something if a document is wrong, incomplete, illegible, or later revised.`,
        "You remain responsible for the decisions you make with your contractor, including whether to sign, pay, or change the work. A budget projection is not a warranty of the final account.",
      ],
    },
    {
      id: "third-parties",
      heading: "Third-party services",
      paragraphs: [
        "No payment, email, analytics, or AI provider is connected to this website. Email, banking, and other services you use outside the site have their own terms.",
      ],
    },
    {
      id: "changes",
      heading: "Changes",
      paragraphs: [
        `The current terms are the version on this page, dated ${legalUpdated}. If the page is updated, later use of the site follows the updated version. A proposal you have already accepted keeps the terms written in that proposal.`,
        "Questions about a request should include its reference and can be sent through the contact page.",
      ],
    },
  ];
}
