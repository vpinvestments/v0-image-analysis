import type { Metadata } from "next"
import CommunityClient from "./CommunityClient"

export const metadata: Metadata = {
  title: "Community Hub - VP Investments",
  description: "Join the VP Investments community. Connect with traders, share insights, and grow together.",
}

export default function CommunityPage() {
  return <CommunityClient />
}
