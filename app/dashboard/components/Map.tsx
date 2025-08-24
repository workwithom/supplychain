"use client"

import { useEffect } from "react"
import L from "leaflet"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "/images/marker-icon-2x.png",
    iconUrl: "/images/marker-icon.png",
    shadowUrl: "/images/marker-shadow.png",
})

type Risk = {
    id: number
    type: string
    location: string
    impact: string
    coordinates: [number, number]
}

interface MapProps {
    risks: Risk[]
    onRiskSelect?: (risk: Risk) => void
}

export default function Map({ risks, onRiskSelect }: MapProps) {
    return (
        <MapContainer
            center={[20, 0]}
            zoom={2}
            style={{ height: "100%", width: "100%" }}
            className="z-0"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {risks.map((risk) => (
                <Marker
                    key={risk.id}
                    position={risk.coordinates}
                    eventHandlers={{
                        click: () => onRiskSelect?.(risk),
                    }}
                >
                    <Popup>
                        <div className="p-2">
                            <h3 className="font-semibold">{risk.type}</h3>
                            <p className="text-sm">{risk.location}</p>
                            <p className="text-sm font-medium mt-1">Impact: {risk.impact}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}
