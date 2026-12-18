import LegalPageLayout from "./LegalPageLayout";
import { termsMetadata } from "../data/termsMetadata";

const sections = [
  {
    id: "role",
    title: "GENERAL DISCLAIMER & ROLE OF THE COMPANY",
    label: "Company’s role",
    content: (
      <>
        <p>Chhabra Properties Pvt. Ltd. provides real estate brokerage, property consultancy, marketing and advisory services across Noida, Greater Noida and the Yamuna Expressway region.</p>
        <ul>
          <li><strong>Real Estate Services:</strong> Our services cover residential, commercial and industrial properties, including plots, apartments, houses, villas, warehouses and land.</li>
          <li><strong>Role of the Company:</strong> Where the Company acts as a real estate agent or intermediary, it is not responsible for the construction or development obligations of the respective developer.</li>
          <li><strong>Informational Purpose:</strong> Website content is intended to assist users in exploring real estate opportunities.</li>
          <li><strong>Professional Advice:</strong> Website information should not be treated as independent legal, financial or taxation advice.</li>
        </ul>
      </>
    ),
  },
  {
    id: "rera",
    title: "RERA COMPLIANCE & PROPERTY INFORMATION",
    label: "RERA & property information",
    content: (
      <>
        <p>Real estate projects and transactions are subject to applicable provisions of the Real Estate (Regulation and Development) Act, 2016, and relevant state regulations.</p>
        <ul>
          <li><strong>Project Verification:</strong> Customers should independently verify applicable project and agent registration details through the official UP RERA portal.</li>
          <li><strong>Authority Approvals:</strong> Property approvals, allotment conditions and development permissions should be verified with the relevant authority, including NOIDA Authority, Greater Noida Industrial Development Authority (GNIDA) and Yamuna Expressway Industrial Development Authority (YEIDA).</li>
          <li><strong>Property Information:</strong> Project specifications, possession schedules, payment plans and approvals may be obtained from developers, property owners or other available sources.</li>
          <li><strong>Developer Responsibilities:</strong> Developers remain responsible for their respective construction, statutory approvals and contractual delivery obligations. The Company remains responsible for its own applicable legal and contractual obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "agreements",
    title: "PROPERTY OFFERS & GOVERNING AGREEMENTS",
    label: "Offers & agreements",
    content: (
      <>
        <p>Property listings and promotional materials published on this website are intended to invite customer enquiries.</p>
        <ul>
          <li><strong>Property Enquiries:</strong> Submitting an enquiry does not automatically confirm a property reservation or allotment.</li>
          <li><strong>Transaction Agreements:</strong> Property transactions are governed by the relevant written agreements executed between the concerned parties.</li>
          <li><strong>Final Documentation:</strong> Property prices, payment schedules, ownership conditions and possession terms must be confirmed through the applicable transaction documents.</li>
          <li><strong>Brokerage Agreements:</strong> Any brokerage or consultancy charges must be communicated and agreed upon separately.</li>
        </ul>
      </>
    ),
  },
  {
    id: "images",
    title: "PROPERTY IMAGES & VISUAL REPRESENTATIONS",
    label: "Images & representations",
    content: (
      <>
        <p>The website may contain photographs, architectural illustrations, promotional images, virtual walkthroughs and computer-generated property designs.</p>
        <ul>
          <li><strong>Illustrative Content:</strong> Conceptual images and artistic impressions may differ from completed properties.</li>
          <li><strong>Property Specifications:</strong> Designs, layouts and specifications may change subject to applicable approvals, agreements and legal requirements.</li>
          <li><strong>Actual Property Verification:</strong> Customers are encouraged to inspect properties and verify their actual condition before completing a transaction.</li>
        </ul>
      </>
    ),
  },
  {
    id: "maps",
    title: "FLOOR PLANS, SECTOR MAPS & MASTER PLANS",
    label: "Floor plans & maps",
    content: (
      <>
        <p>The website may provide floor plans, sector maps, authority layouts, location maps and master plans covering Noida, Greater Noida and the Yamuna Expressway region.</p>
        <ul>
          <li><strong>Indicative Layouts:</strong> Published maps and plans are provided for general location guidance and may not represent exact dimensions.</li>
          <li><strong>Property Measurements:</strong> Plot sizes, carpet areas, built-up areas and other measurements should be verified against official property documents.</li>
          <li><strong>Authority Maps:</strong> Users should consult the latest approved plans issued by NOIDA Authority, GNIDA or YEIDA, as applicable.</li>
          <li><strong>Location and Distances:</strong> Distances, travel times and connectivity information obtained from mapping services may vary.</li>
          <li><strong>Land Use Verification:</strong> Customers should independently confirm land-use classifications, zoning restrictions and permitted development activities.</li>
        </ul>
      </>
    ),
  },
  {
    id: "booking",
    title: "PROPERTY BOOKING, AREA & PRICING VARIATIONS",
    label: "Booking, area & pricing",
    content: (
      <>
        <p>Property availability, pricing and booking conditions may vary depending on market conditions and the terms of the property owner, developer or relevant authority.</p>
        <ul>
          <li><strong>Property Availability:</strong> Online listings do not guarantee continued availability.</li>
          <li><strong>Price Confirmation:</strong> Customers must confirm the final property price before entering into a transaction.</li>
          <li><strong>Area Variations:</strong> Any changes in property measurements shall be governed by the applicable agreement and legal requirements.</li>
          <li><strong>Additional Charges:</strong> Stamp duty, registration fees, taxes, maintenance charges, transfer charges and brokerage may apply where relevant.</li>
          <li><strong>Booking Payments:</strong> Customers should verify the payment recipient, booking documentation and cancellation conditions before transferring funds.</li>
        </ul>
      </>
    ),
  },
  {
    id: "amenities",
    title: "AMENITIES & SURROUNDING INFRASTRUCTURE",
    label: "Amenities & infrastructure",
    content: (
      <>
        <p>Information regarding amenities, public facilities and infrastructure is provided to help customers understand the surrounding location.</p>
        <ul>
          <li><strong>Project Amenities:</strong> Facilities advertised for under-construction projects may depend on project completion and approved development plans.</li>
          <li><strong>Regional Connectivity:</strong> Information may include expressways, metro connectivity, highways, educational institutions, healthcare facilities and commercial developments.</li>
          <li><strong>Upcoming Infrastructure:</strong> Proposed developments, including infrastructure around the Yamuna Expressway and Noida International Airport region, are subject to government approvals and implementation schedules.</li>
          <li><strong>External Development:</strong> The Company does not control the completion or operation of infrastructure developed by government authorities or independent third parties.</li>
        </ul>
      </>
    ),
  },
  {
    id: "risks",
    title: "FINANCIAL & REAL ESTATE INVESTMENT RISKS",
    label: "Investment risks",
    content: (
      <>
        <p>Real estate transactions involve financial, regulatory and market-related risks.</p>
        <ul>
          <li><strong>Market Conditions:</strong> Property values and rental demand may increase or decrease.</li>
          <li><strong>Investment Returns:</strong> Estimated appreciation, rental income and investment projections are not guaranteed.</li>
          <li><strong>Independent Assessment:</strong> Customers should evaluate their financial circumstances and obtain independent professional advice before investing.</li>
          <li><strong>Property Due Diligence:</strong> Ownership records, title documents, outstanding dues, encumbrances and applicable permissions should be verified before completing any purchase.</li>
        </ul>
      </>
    ),
  },
  {
    id: "liability",
    title: "LIMITATION OF LIABILITY & INDEMNITY",
    label: "Liability & indemnity",
    content: (
      <>
        <p>Chhabra Properties Pvt. Ltd. aims to provide useful property information and professional assistance. However, certain matters remain outside the Company's reasonable control.</p>
        <p>Subject to applicable law, the Company shall not be responsible for losses arising solely from:</p>
        <ul>
          <li>Unauthorized or unlawful use of the website.</li>
          <li>Independent investment decisions made without appropriate verification.</li>
          <li>Construction delays or contractual defaults attributable to third-party developers.</li>
          <li>Changes in government policies, authority regulations or external infrastructure.</li>
          <li>Unauthorized alterations to information by third parties.</li>
        </ul>
        <p>Users may be responsible for losses caused by their unlawful misuse of the website, to the extent permitted by applicable law.</p>
        <p>Nothing in these terms excludes any liability or consumer protection right that cannot lawfully be excluded.</p>
      </>
    ),
  },
  {
    id: "consent",
    title: "CUSTOMER COMMUNICATION & CONSENT",
    label: "Communication & consent",
    content: (
      <>
        <p>Customers may provide their contact information through enquiry forms, property consultation requests and other communication channels.</p>
        <ul>
          <li><strong>Service Communication:</strong> The Company may contact customers regarding their property enquiries and requested services.</li>
          <li><strong>Communication Channels:</strong> Communication may take place through telephone calls, SMS, WhatsApp or email, subject to applicable requirements.</li>
          <li><strong>Promotional Communication:</strong> Marketing communications shall be subject to applicable consent and telecom regulations.</li>
          <li><strong>Withdrawal of Consent:</strong> Customers may request to stop promotional communications through available opt-out methods.</li>
        </ul>
      </>
    ),
  },
  {
    id: "privacy",
    title: "DATA PRIVACY & PROTECTION",
    label: "Data privacy",
    content: (
      <>
        <p>Chhabra Properties Pvt. Ltd. recognizes the importance of protecting customer information.</p>
        <ul>
          <li><strong>Personal Information:</strong> Information submitted through the website shall be handled in accordance with the Company's Privacy Policy and applicable legal requirements.</li>
          <li><strong>Data Usage:</strong> Customer information may be used for responding to enquiries, providing requested services and other disclosed purposes.</li>
          <li><strong>Privacy Rights:</strong> Customers may exercise applicable privacy rights through the designated contact channels.</li>
          <li><strong>Privacy Policy:</strong> Users are encouraged to review the Privacy Policy available on this website for further information.</li>
        </ul>
      </>
    ),
  },
  {
    id: "jurisdiction",
    title: "GOVERNING LAW & JURISDICTION",
    label: "Governing law",
    content: (
      <>
        <p>These Terms & Conditions shall be governed by the applicable laws of India.</p>
        <ul>
          <li><strong>Applicable Regulations:</strong> Property transactions shall be subject to relevant central and state laws, authority regulations and applicable real estate requirements.</li>
          <li><strong>Dispute Resolution:</strong> Parties are encouraged to resolve disputes through appropriate communication and lawful resolution mechanisms.</li>
          <li><strong>Jurisdiction:</strong> Disputes shall be subject to the jurisdiction of competent courts, tribunals and statutory authorities, as determined by applicable law.</li>
          <li><strong>Policy Updates:</strong> The Company may update these terms from time to time, subject to applicable legal requirements.</li>
        </ul>
      </>
    ),
  },
  {
    id: "contact",
    title: "CONTACT INFORMATION",
    label: "Contact information",
    content: (
      <>
        <p>For questions regarding these Terms & Conditions, property enquiries or real estate services, please contact:</p>
        <p><strong>Chhabra Properties Pvt. Ltd.</strong></p>
        <p>Head Office: 204, S L Tower, Alpha-I Commercial Belt, Greater Noida, Uttar Pradesh, India.</p>
        <p>Email: <a href="mailto:info@cpgroup.in">info@cpgroup.in</a></p>
        <p>Contact Number: <a href="tel:+916262626462">+91 6262626462</a></p>
        <p><strong>Service Areas:</strong> Noida, Greater Noida, Greater Noida West and Yamuna Expressway Region.</p>
        <p>© Chhabra Properties Pvt. Ltd. All Rights Reserved.</p>
      </>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Understand the terms governing our real estate services in Noida, Greater Noida and Yamuna Expressway."
      metadata={termsMetadata}
      sections={sections}
    >
      <p><strong>Company Name:</strong> Chhabra Properties Pvt. Ltd.</p>
      <p><strong>Service Locations:</strong> Noida, Greater Noida, Greater Noida West and Yamuna Expressway Region, Uttar Pradesh, India.</p>
      <p>By accessing or using this website, you agree to these Terms & Conditions. These terms govern the use of our website, property listings, real estate information, marketing materials and related services. If you disagree with these terms, please discontinue using the website.</p>
    </LegalPageLayout>
  );
}
