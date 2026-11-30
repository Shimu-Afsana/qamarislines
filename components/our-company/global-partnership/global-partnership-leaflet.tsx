'use client'

import { useState } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Tooltip,
  useMap,
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { MapPin, Globe2 } from 'lucide-react'
import {
  dubaiHeadquarters,
  globalPartnershipRegions,
  type GlobalPartnershipRegion,
} from './global-partnership-data'

function MapResize() {
  const map = useMap()

  return null
}

export default function GlobalPartnershipLeaflet() {
  const [selectedId, setSelectedId] = useState('south-asia')

  const selectedRegion =
    globalPartnershipRegions.find((region) => region.id === selectedId) ??
    globalPartnershipRegions[0]

  const dubaiPosition: [number, number] = [
    dubaiHeadquarters[1],
    dubaiHeadquarters[0],
  ]

  const selectedPosition: [number, number] = [
    selectedRegion.coordinates[1],
    selectedRegion.coordinates[0],
  ]

  return (
    <section className="bg-white px-5 py-20 sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#ff0000]">
            Our Global Network
          </p>

          <h2 className="text-3xl font-medium tracking-tight text-[#2b3386] sm:text-4xl md:text-5xl">
            Connecting Markets Across the World
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#2b3386]/65">
            Explore our global trade regions and the connections that support
            international shipping and logistics.
          </p>
        </div>

        <div className="grid overflow-hidden border border-[#2b3386]/10 bg-white lg:grid-cols-[1.55fr_0.85fr]">
          <div className="relative min-h-[420px] lg:min-h-[590px]">
            <div className="absolute left-4 top-4 z-[500] flex items-center gap-2 border border-[#2b3386]/10 bg-white px-4 py-3 shadow-sm">
              <Globe2 className="size-4 text-[#ff0000]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2b3386]">
                Global Trade Network
              </span>
            </div>

            <MapContainer
              center={[18, 35]}
              zoom={2}
              minZoom={2}
              maxZoom={7}
              scrollWheelZoom={false}
              worldCopyJump
              className="h-[420px] w-full lg:h-[590px]"
            >
              <TileLayer
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

              <Polyline
                positions={[dubaiPosition, selectedPosition]}
                pathOptions={{
                  color: '#ff0000',
                  weight: 2,
                  opacity: 0.8,
                  dashArray: '6 8',
                }}
              />

              <CircleMarker
                center={dubaiPosition}
                radius={8}
                pathOptions={{
                  color: '#ffffff',
                  weight: 3,
                  fillColor: '#ff0000',
                  fillOpacity: 1,
                }}
              >
                <Tooltip direction="top" permanent>
                  Dubai HQ
                </Tooltip>
              </CircleMarker>

              {globalPartnershipRegions.map((region) => {
                const position: [number, number] = [
                  region.coordinates[1],
                  region.coordinates[0],
                ]

                const active = selectedId === region.id

                return (
                  <CircleMarker
                    key={region.id}
                    center={position}
                    radius={active ? 8 : 6}
                    eventHandlers={{
                      click: () => setSelectedId(region.id),
                    }}
                    pathOptions={{
                      color: '#ffffff',
                      weight: 2,
                      fillColor: active ? '#ff0000' : '#2b3386',
                      fillOpacity: 1,
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -8]}>
                      {region.name}
                    </Tooltip>
                  </CircleMarker>
                )
              })}
            </MapContainer>
          </div>

          <div className="flex flex-col border-t border-[#2b3386]/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div>
              <div className="mb-5 flex size-11 items-center justify-center rounded-full bg-[#ff0000]/10">
                <MapPin className="size-5 text-[#ff0000]" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff0000]">
                Selected Trade Region
              </p>

              <h3 className="mt-3 text-2xl font-medium text-[#2b3386] sm:text-3xl">
                {selectedRegion.name}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#2b3386]/65">
                {selectedRegion.description}
              </p>
            </div>

            <div className="mt-8 border-t border-[#2b3386]/10 pt-6">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2b3386]">
                Markets
              </h4>

              <div className="flex flex-wrap gap-2">
                {selectedRegion.markets.map((market) => (
                  <span
                    key={market}
                    className="border border-[#2b3386]/10 px-3 py-2 text-xs text-[#2b3386]/75"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>

          <div className="mt-7 border-t border-[#2b3386]/10 pt-6">
  <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2b3386]">
    Key Ports
  </h4>

  <div className="flex flex-col space-y-3">
    {selectedRegion.ports.map((port) => (
      <div
        key={port}
        className="flex items-center gap-3 text-sm text-[#2b3386]/75"
      >
        <span className="size-1.5 shrink-0 rounded-full bg-[#ff0000]" />
        {port}
      </div>
    ))}
  </div>
</div>

            <div className="mt-auto pt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#2b3386]/50">
                Explore Trade Regions
              </p>

              <div className="grid grid-cols-2 gap-2">
                {globalPartnershipRegions.map((region) => (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedId(region.id)}
                    className={`border px-3 py-3 text-left text-xs transition-colors ${
                      selectedId === region.id
                        ? 'border-[#ff0000] bg-[#ff0000] text-white'
                        : 'border-[#2b3386]/10 text-[#2b3386] hover:border-[#ff0000] hover:text-[#ff0000]'
                    }`}
                  >
                    {region.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}