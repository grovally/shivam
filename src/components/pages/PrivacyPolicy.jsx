import LegalPageLayout from "./LegalPageLayout";
import { privacyMetadata } from "../data/privacyMetadata";

const sections = [
  {
    id: "scope",
    title: "INTRODUCTION AND SCOPE",
    label: "Introduction & scope",
    content: (
      <p>
        This policy covers visits to chhabra-properties.com and enquiries you make
        through our contact form, by phone, by email or through WhatsApp. It covers
        browsing property listings, viewing sector maps and reading our articles.
        A developer or property owner you contact directly may handle your
        information under a separate privacy policy.
      </p>
    ),
  },
  {
    id: "information",
    title: "INFORMATION WE COLLECT",
    label: "Information we collect",
    content: (
      <ul>
        <li><strong>Contact form.</strong> The form requires your full name, phone number, email address, subject and message. You can browse the site without submitting it.</li>
        <li><strong>Property preferences.</strong> Your message may include a preferred sector, property type, budget or a time to call you.</li>
        <li><strong>Direct communications.</strong> When you call, email or send a WhatsApp message, we may receive your number, email address, display name and the information you share.</li>
        <li><strong>Website visits.</strong> Services that deliver or measure the site may receive your IP address, browser and device details, the page requested, the referring page and the time of the request.</li>
      </ul>
    ),
  },
  {
    id: "purposes",
    title: "HOW WE USE YOUR INFORMATION",
    label: "How we use information",
    content: (
      <ul>
        <li><strong>Responding to you.</strong> Your name and contact details help us identify your enquiry and reply.</li>
        <li><strong>Finding relevant properties.</strong> The subject, message and preferences you provide help us suggest suitable options, answer questions or discuss a requested site visit.</li>
        <li><strong>Running the website.</strong> Technical requests let your browser load listings, images, maps and articles. Analytics helps us understand which pages visitors use.</li>
      </ul>
    ),
  },
  {
    id: "communications",
    title: "PROPERTY ENQUIRIES AND COMMUNICATIONS",
    label: "Property enquiries",
    content: (
      <>
        <p>When you submit the contact form, your browser sends all five fields to our enquiry service hosted on Render. If you prefer, use the phone number or email address in section 13.</p>
        <p>Tell us how you prefer to receive a reply. A request for property information is separate from permission to send promotions. If you receive promotional messages, you can ask us to stop by identifying the number or address receiving them.</p>
        <p>Please share only what we need to answer your question. Leave out identity documents, financial account details, passwords and one-time codes.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "COOKIES AND TRACKING TECHNOLOGIES",
    label: "Cookies & tracking",
    content: (
      <>
        <p>The website loads Google Analytics when a page opens. Depending on browser and service settings, Google may use cookies and device identifiers to distinguish visits and measure page views and interactions. Embedded content may also use cookies.</p>
        <ul>
          <li><strong>Browser controls.</strong> You can block or clear cookies and restrict third-party content in your browser. Some embedded features may stop working. Clearing cookies does not erase a message you have already sent.</li>
          <li><strong>Analytics choices.</strong> Google offers a <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out browser add-on</a> for supported browsers.</li>
          <li><strong>Administrator access.</strong> The separate staff login uses browser local storage for an authentication token. Visitors do not need an administrator account to browse properties.</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "INFORMATION SHARING AND DISCLOSURE",
    label: "Sharing & disclosure",
    content: (
      <>
        <p>Different services receive different parts of your information. Vercel serves the website, Render hosts the enquiry and blog services, and Cloudinary delivers images. Loading an image sends a request to the image provider. Submitting the form sends the details you enter to the enquiry service.</p>
        <p>Before asking us to arrange an introduction, you can ask who would receive your contact details and why. We may also have to disclose information in response to a binding legal requirement.</p>
      </>
    ),
  },
  {
    id: "external-services",
    title: "THIRD-PARTY WEBSITES AND SERVICES",
    label: "Third-party services",
    content: (
      <>
        <p>When a Google Maps view or Instagram reel loads, your browser can connect to the provider even if you do not click the content. The provider may receive technical details about your visit and associate them with an account you are signed into.</p>
        <p>Opening a WhatsApp link takes you to WhatsApp, where you choose whether to send a message. External websites and apps have their own privacy settings. See the policies of <a href="https://policies.google.com/privacy">Google</a>, <a href="https://privacycenter.instagram.com/policy/">Instagram</a> and <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp</a> for details.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "DATA SECURITY",
    label: "Data security",
    content: (
      <>
        <p>The website and contact form use HTTPS to encrypt information in transit. This protects the connection between your browser and the receiving service. It cannot prevent someone with access to your device from viewing information on it.</p>
        <p>The contact form currently writes submitted details to the browser’s developer console. Avoid entering private information on a shared device. If you suspect misuse of your enquiry details, contact us promptly without sending passwords or security codes.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "DATA RETENTION",
    label: "Data retention",
    content: (
      <p>How long a record needs to be kept can depend on whether your enquiry is still open, whether it leads to a transaction and whether legal record-keeping or dispute resolution requires it. To ask how long a particular record is kept or request its deletion, contact us with the approximate date of your enquiry. External services may keep separate records under their own policies.</p>
    ),
  },
  {
    id: "choices",
    title: "USER PRIVACY RIGHTS AND CHOICES",
    label: "Privacy rights & choices",
    content: (
      <>
        <p>You can contact us using section 13 to make a privacy request. Please use the contact details you used for the original enquiry so we can locate it. We may need to verify your identity before disclosing or changing a record.</p>
        <ul>
          <li><strong>Access and correction.</strong> Ask what personal information we hold, how it is used, who has received it, or ask to correct incomplete or inaccurate details.</li>
          <li><strong>Erasure.</strong> Ask to delete information that is no longer needed. Some records may need to be kept to meet legal obligations.</li>
          <li><strong>Consent.</strong> Where processing relies on consent, you can withdraw it for future use. This may affect our ability to provide a service that requires the information.</li>
          <li><strong>Grievances and nomination.</strong> You can raise a concern and ask about nominating someone to exercise your rights in the event of death or incapacity.</li>
        </ul>
        <p>Statutory rights and remedies depend on the law in force when you make your request. Where the relevant provisions of India’s Digital Personal Data Protection Act, 2023 apply, you may approach the Data Protection Board of India after exhausting the applicable grievance process.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "CHILDREN’S PRIVACY",
    label: "Children’s privacy",
    content: (
      <p>Property enquiries are intended for adults. If you are under 18, please ask a parent or lawful guardian to make the enquiry. If you believe a child has shared personal information, contact us with enough detail to locate the submission and request its review or removal. Please avoid sending additional information about the child in your first message.</p>
    ),
  },
  {
    id: "updates",
    title: "CHANGES TO THIS PRIVACY POLICY",
    label: "Policy changes",
    content: (
      <p>We may update this page when our website, services or legal obligations change. Please review it before sharing new information. A change to this page does not by itself give us consent to use your information for a new purpose.</p>
    ),
  },
  {
    id: "contact",
    title: "CONTACT AND GRIEVANCE INFORMATION",
    label: "Contact & grievances",
    content: (
      <>
        <p>For a privacy question, correction, deletion request or complaint, use the company’s general contact details below. In an email, use “Privacy request” or “Privacy grievance” as the subject and describe the concern and the outcome you are seeking.</p>
        <address className="space-y-2 not-italic">
          <strong>Chhabra Properties Pvt. Ltd.</strong>
          <p>204, S L Tower, Alpha-I Commercial Belt, Greater Noida, Uttar Pradesh, India.</p>
          <p>Email <a href="mailto:info@cpgroup.in">info@cpgroup.in</a></p>
          <p>Phone <a href="tel:+916262626462">+91 6262626462</a></p>
        </address>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="Learn how Chhabra Properties collects, uses and protects your personal information."
      metadata={privacyMetadata}
      sections={sections}
    >
      <p><strong>Chhabra Properties Pvt. Ltd.</strong> provides real estate services in Noida, Greater Noida, Greater Noida West and the Yamuna Expressway region of Uttar Pradesh, India.</p>
      <p>This policy explains what happens when you browse our website, use a map or contact us about a property. Section 13 lists the ways you can reach us about your information.</p>
    </LegalPageLayout>
  );
}
