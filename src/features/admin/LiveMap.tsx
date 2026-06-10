import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import type { Mission } from '@types'

const STATUS_COLOR: Record<string, string> = {
  PENDING:   '#F59E0B',
  ACCEPTED:  '#3B82F6',
  ON_SITE:   '#8B5CF6',
  COMPLETED: '#10B981',
  CANCELLED: '#EF4444',
}

export function LiveMap({ missions }: { missions: Mission[] }) {
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

    mapRef.current = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [9.5375, 33.8869],  // Tunisia center
      zoom: 6,
    })

    return () => mapRef.current?.remove()
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !map.isStyleLoaded()) return

    missions.forEach((m) => {
      new mapboxgl.Marker({ color: STATUS_COLOR[m.status] })
        .setLngLat([m.location.lng, m.location.lat])
        .setPopup(new mapboxgl.Popup().setHTML(
          `<strong>${m.vehicleType}</strong><br>${m.status}<br>${m.location.label}`
        ))
        .addTo(map)
    })
  }, [missions])

  return <div ref={containerRef} className="w-full h-[600px] rounded-xl overflow-hidden" />
}