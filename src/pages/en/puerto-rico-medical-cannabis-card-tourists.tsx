import Head from "next/head"
import Link from "next/link"
import { GuideLayout, GuideSection } from "@/components/guide-layout"

const FORM = "https://form.canadoctors.com/tourist?utm_source=web&utm_medium=seo&utm_campaign=tourists"

const faqs = [
  {
    q: "Can tourists get a medical cannabis card in Puerto Rico?",
    a: "Yes. Visitors who hold a valid medical cannabis card or recommendation from their home state can apply for a temporary Puerto Rico medical cannabis license for 30, 60 or 90 days.",
  },
  {
    q: "How much does the temporary license cost?",
    a: "With CanaDoctors it costs $49 for 30 days, $89 for 60 days or $129 for 90 days. It includes the online process and a video consultation with a physician authorized by the Puerto Rico Department of Health.",
  },
  {
    q: "Is the consultation in person?",
    a: "No. The evaluation is done by video call (audio and video) with a physician authorized by the Puerto Rico Department of Health.",
  },
  {
    q: "How long does it take?",
    a: "Apply before your trip if you can. The physician's recommendation is issued after your video consultation, and you will receive your documents by email. Timing can vary.",
  },
  {
    q: "Can I take cannabis back home?",
    a: "No. Cannabis remains illegal under U.S. federal law, so you cannot take it off the island, including on flights. Medical cannabis must be bought at licensed Puerto Rico dispensaries and used according to local rules.",
  },
]

export default function TouristsPage() {
  return (
    <>
      <Head>
        <link rel="alternate" hrefLang="en" href="https://www.canadoctors.com/en/puerto-rico-medical-cannabis-card-tourists" />
        <link rel="alternate" hrefLang="es" href="https://www.canadoctors.com/" />
      </Head>
      <GuideLayout
        path="/en/puerto-rico-medical-cannabis-card-tourists"
        lang="en"
        title="Puerto Rico Medical Cannabis Card for Tourists | 30, 60 or 90 days | CanaDoctors"
        description="Visiting Puerto Rico? Get a temporary medical cannabis license online: video consultation with a Department of Health authorized physician. From $49 for 30 days."
        h1="Puerto Rico medical cannabis card for tourists"
        intro="If you have a valid medical cannabis card from your state, you can apply online for a temporary Puerto Rico license for 30, 60 or 90 days. Fill out the form, have a video consultation with an authorized physician and we handle the rest."
        cta={{ label: "Apply as a tourist", href: FORM, note: "30 days $49 · 60 days $89 · 90 days $129" }}
        faqs={faqs}
        breadcrumb="Medical cannabis card for tourists"
        disclaimer="CanaDoctors connects patients with physicians authorized by the Puerto Rico Department of Health and handles the application. Medical recommendations depend on the physician's evaluation, under Puerto Rico Law 42-2017 and Regulation 9038. Medical cannabis is for licensed patients only and may not be taken out of Puerto Rico."
      >
        <GuideSection title="How it works">
          <ol className="list-decimal pl-6 space-y-3">
            <li>
              <strong>Fill out the online form</strong> with your information and your current state medical cannabis card.
            </li>
            <li>
              <strong>Video consultation</strong> with a physician authorized by the Puerto Rico Department of Health.
            </li>
            <li>
              <strong>Receive your documents by email</strong> and visit a licensed Puerto Rico dispensary with your ID.
            </li>
          </ol>
        </GuideSection>

        <GuideSection title="What you need">
          <ul className="list-disc pl-6 space-y-2">
            <li>A valid (unexpired) medical cannabis card or recommendation from your home state.</li>
            <li>A government-issued photo ID.</li>
            <li>A phone or computer with a camera for the video consultation.</li>
          </ul>
        </GuideSection>

        <GuideSection title="Prices">
          <ul className="list-disc pl-6 space-y-2">
            <li>30 days: $49</li>
            <li>60 days: $89</li>
            <li>90 days: $129</li>
          </ul>
          <p>
            Live in Puerto Rico? See the{" "}
            <Link href="/precio-licencia-cannabis-medicinal-puerto-rico" className="text-brand-primary underline">
              resident license prices
            </Link>{" "}
            (en español).
          </p>
        </GuideSection>
      </GuideLayout>
    </>
  )
}
