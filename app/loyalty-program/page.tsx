import { BarChart3, Coffee, Database, Gift, Percent, QrCode, Repeat, Scissors, Smartphone, Stamp, Timer, Trash2, Users, Dumbbell, IceCream } from "lucide-react"
import { createMetadata } from "@/lib/seo"
import { Container, Eyebrow, PageHeader, SectionHeading } from "@/components/shared/section-heading"
import { StampCardDemo } from "@/components/loyalty/stamp-card-demo"
import { BenefitGrid } from "@/components/shared/benefit-grid"
import { CtaBanner } from "@/components/shared/cta-banner"
import { DemoButton } from "@/components/shared/demo-button"
import { Reveal } from "@/components/shared/reveal"

export const metadata = createMetadata({
  title: "Digital Loyalty Program",
  description:
    "A digital stamp card that breaks your customers' habit of visiting competitors. No app download, no paper cards. Set any reward and get more repeat visits.",
  path: "/loyalty-program",
})

const offers = [
  { Icon: Coffee, text: "Visit 4 times, get a free coffee" },
  { Icon: Scissors, text: "6th haircut free" },
  { Icon: Dumbbell, text: "Free personal training session" },
  { Icon: Percent, text: "20% off on your 5th visit" },
  { Icon: IceCream, text: "Free dessert after 3 meals" },
]

const flow = [
  { Icon: QrCode, title: "Scan the code", text: "The customer scans the QR code at your counter." },
  { Icon: Smartphone, title: "Open the card", text: "A stamp card opens in their phone. No app download." },
  { Icon: Stamp, title: "Collect a stamp", text: "Every visit adds a stamp, automatically." },
  { Icon: Gift, title: "Claim the reward", text: "When the card is full, they enjoy their reward." },
]

const benefits = [
  { Icon: Trash2, title: "No paper cards", text: "Nothing to print, lose or forget. The card lives in your customer's phone." },
  { Icon: Repeat, title: "More repeat visits", text: "A reward they're close to unlocking brings them back to you, not the competitor." },
  {
    Icon: Database,
    title: "Your customer data",
    text: "See names, phone numbers and visit history in your dashboard, and use it for personal marketing with customers who opt in.",
  },
  { Icon: Timer, title: "Setup in minutes", text: "We set it up for you. Pick your offer and you're ready the same day." },
]

const dashboardRows = [
  { Icon: Users, title: "Customers", text: "Names, phone numbers and visit history, in one place." },
  { Icon: BarChart3, title: "Repeat visits", text: "See how many regulars are close to earning a reward." },
  { Icon: Gift, title: "Rewards", text:
