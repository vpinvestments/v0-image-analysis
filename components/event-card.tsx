"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Calendar, ExternalLink } from "lucide-react"

export interface CryptoEvent {
  id: string
  title: string
  description: string
  date_event: string
  source?: { name: string; url?: string }
}

/**
 * Small reusable card for a crypto-event.
 */
export default function EventCard({ event }: { event: CryptoEvent }) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 bg-black/20 backdrop-blur-sm border-white/10 hover:bg-black/30">
      <CardHeader>
        <CardTitle className="text-base font-semibold leading-snug line-clamp-2 text-white">{event.title}</CardTitle>
        <div className="mt-2 flex items-center text-xs text-gray-300">
          <Calendar className="h-3 w-3 mr-1" />
          {new Date(event.date_event).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-gray-100 line-clamp-3">{event.description}</p>
        {event.source && (
          <div className="flex items-center justify-between text-xs text-gray-300 pt-2 border-t border-white/10">
            <span className="text-gray-300">Source: {event.source.name}</span>
            {event.source.url && (
              <a
                href={event.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-blue-400 hover:underline"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
