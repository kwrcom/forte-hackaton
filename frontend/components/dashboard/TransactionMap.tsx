"use client"

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Transaction } from '@/hooks/useRealTimeTransactions'

interface TransactionMapProps {
    transactions: Transaction[]
}

export default function TransactionMap({ transactions }: TransactionMapProps) {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return <div className="h-[400px] w-full bg-gray-100 animate-pulse rounded-lg flex items-center justify-center text-gray-400">Loading Map...</div>
    }

    return (
        <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />

            {transactions.map((tx) => (
                <div key={tx.id}>
                    <CircleMarker
                        center={[tx.location.lat, tx.location.lng]}
                        pathOptions={{
                            color: tx.status === 'fraud' ? 'red' : tx.status === 'suspicious' ? 'orange' : 'green',
                            fillColor: tx.status === 'fraud' ? 'red' : tx.status === 'suspicious' ? 'orange' : 'green',
                            fillOpacity: 0.7
                        }}
                        radius={6}
                    >
                        <Popup>
                            <div className="text-xs">
                                <strong>{tx.sender}</strong><br />
                                ${tx.amount}<br />
                                Risk: {tx.riskScore.toFixed(0)}%
                            </div>
                        </Popup>
                    </CircleMarker>

                    {/* Visualizing flow - drawing a line to a "server" or destination for effect */}
                    {/* In a real app, this would be sender -> receiver coords. For now, random lines to show activity */}
                    <Polyline
                        positions={[
                            [tx.location.lat, tx.location.lng],
                            [tx.location.lat + (Math.random() * 10 - 5), tx.location.lng + (Math.random() * 10 - 5)]
                        ]}
                        pathOptions={{
                            color: tx.status === 'fraud' ? 'red' : 'green',
                            weight: 1,
                            opacity: 0.5,
                            dashArray: '5, 10'
                        }}
                    />
                </div>
            ))}
        </MapContainer>
    )
}
