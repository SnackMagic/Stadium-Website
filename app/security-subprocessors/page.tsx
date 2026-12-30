import type { Metadata } from "next";

import { H2, P } from "../components/page/mdx";
import StaticPage from "../components/page/StaticPage";

/* /security-subprocessors — ported word for word from the live
   bystadium.com page, on the StaticPage template. Update SUBPROCESSORS when a
   vendor changes (the privacy policy and /integrations/security link here). */

export const metadata: Metadata = {
  title: "Subprocessors | Stadium",
  description:
    "The sub-processors Kitchen Stadium Inc. has engaged in accordance with the GDPR Data Processing Addendum.",
};

type Subprocessor = { name: string; note?: string; location: string; services: string };

const US = "United States";

const SUBPROCESSORS: Subprocessor[] = [
  { name: "Amazon Web Services", location: US, services: "Web Hosting and other web services like S3, cloudwatch, cloudfront, etc. including the RDS database which stores all data." },
  { name: "Stripe", location: US, services: "Stripe stores and processes credit card for Stadium. All credit card information goes directly to Stripe. In response, we get the last 4 digits of the card." },
  { name: "Hubspot", location: US, services: "CRM for Sales. Customer data is stored for sales reports and connects." },
  { name: "Zendesk | Intercom", location: US, services: "Client Communication Platform for client services." },
  { name: "Google", location: US, services: "Google Analytics, official email provider and Looker internal statistics tool." },
  { name: "Airbrake", location: US, services: "Application Error notification tool. Sends email to a specific engineering group for errors coming in the system." },
  { name: "Atlassian", location: "Australia", services: "Project management, ticket management tool. No customer data, unless reported by customer." },
  { name: "Osano", location: US, services: "Manages cookie consent according to data privacy laws of the user’s country." },
  { name: "FusionAuth", location: US, services: "User authentication and authorisation tool." },
  { name: "Popout d/b/a Shippo", location: US, services: "Provides API to manage logistics/shipping services. Label printing uses Customer address." },
  { name: "FedEx", location: US, services: "Shipping service for parcel delivery. Label printing uses Customer address and provides tracking information." },
  { name: "Mandrill/Mailchimp", location: US, services: "Email notification platform." },
  { name: "ChargeBee", location: US, services: "Applicable only in case of subscriptions and plan purchases." },
  { name: "Merge.dev", note: "(only applicable in case of Integrations)", location: US, services: "Used in case of HRIS/CSM integrations." },
];

/* A real table at md+; below that each row stacks into a block so nothing
   scrolls sideways. The explicit roles keep table semantics for screen readers
   once the display changes. */
function SubprocessorTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-grey-200">
      <table role="table" className="block w-full text-left font-sans text-body-sm text-grey-700 md:table md:border-collapse">
        <caption className="sr-only">Stadium subprocessors, their location and data processing services</caption>
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row">
            {["Subprocessor", "Location", "Data processing services"].map((heading) => (
              <th key={heading} role="columnheader" scope="col" className="bg-grey-100 px-5 py-4 font-display text-lg text-grey-800">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-grey-200 md:table-row-group">
          {SUBPROCESSORS.map(({ name, note, location, services }) => (
            <tr key={name} role="row" className="flex flex-col gap-1 px-5 py-4 md:table-row md:p-0">
              <th role="rowheader" scope="row" className="font-semibold text-grey-800 md:w-1/4 md:px-5 md:py-4 md:align-top">
                {name}
                {note && <span className="block font-normal text-grey-600">{note}</span>}
              </th>
              <td role="cell" className="text-grey-600 md:w-1/5 md:border-t md:border-grey-200 md:px-5 md:py-4 md:align-top md:text-grey-700">
                {location}
              </td>
              <td role="cell" className="pt-1 md:border-t md:border-grey-200 md:px-5 md:py-4 md:align-top">
                {services}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SecuritySubprocessorsPage() {
  return (
    <StaticPage title="Stadium Subprocessors" readTime={false} contact={false}>
      <P>
        Curious about the subprocessors we use? Here you’ll find a list of the sub-processors Kitchen Stadium Inc. has
        engaged with in accordance with the GDPR Data Processing Addendum, which provides processing activities on
        customer data on behalf of customers. Please note that subprocessors relevant to an individual customer will
        depend on the region the customer selects and the particular Services the customer uses.
      </P>

      <SubprocessorTable />

      <H2>Updates</H2>
      <P>
        Don’t worry, you’ll stay in the know. While the subprocessors used by Kitchen Stadium Inc. may change over time,
        we’ll update this page with notice of any new or different subprocessors as appropriate and necessary.
      </P>
    </StaticPage>
  );
}
