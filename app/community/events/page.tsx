import type { Metadata } from "next"
import EventsClient from "./EventsClient"

export const metadata: Metadata = {
  title: "Events & Webinars - VP Investments Community",
  description: "Join live educational sessions, expert talks, and community events to enhance your trading knowledge.",
}

export default function EventsPage() {
  return <EventsClient />
}
