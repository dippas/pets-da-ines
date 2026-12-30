import { useState } from 'react'
import {
  type Season,
  type Service,
  type Stay,
  TABLES,
} from '../../data/pricing'

const TITLE_KEYS = {
  'boarding-full': { unit: 'perNight', table: 'boardingFull' },
  'boarding-half': { unit: 'perHalfDay', table: 'boardingHalf' },
  sitting: { unit: 'perVisit', table: 'sittingTitle' },
  walking: { unit: 'perWalk', table: 'walkingTitle' },
} as const

export function usePricingCalculator() {
  const [service, setService] = useState<Service>('boarding')
  const [season, setSeason] = useState<Season>('low')
  const [stay, setStay] = useState<Stay>('full')
  const [dogs, setDogs] = useState(1)
  const [times, setTimes] = useState(3)

  const isBoarding = service === 'boarding'
  const tableKey = isBoarding
    ? (`boarding-${stay}-${season}` as const)
    : (`visit-${season}` as const)
  const bands = TABLES[tableKey]
  const timesMax = isBoarding ? 7 : 14
  const clampedTimes = Math.min(times, timesMax)
  const band =
    bands.find((band) => clampedTimes >= band.min) ?? bands[bands.length - 1]
  const unitPrice = band.row[dogs - 1]
  const weekTotal = unitPrice * clampedTimes

  const titleKeys =
    TITLE_KEYS[service === 'boarding' ? (`boarding-${stay}` as const) : service]
  const unitLabelKey = isBoarding ? 'nightsPerWeek' : 'timesPerWeek'

  return {
    service,
    setService,
    season,
    setSeason,
    stay,
    setStay,
    dogs,
    setDogs,
    times: clampedTimes,
    setTimes,
    timesMax,
    isBoarding,
    bands,
    band,
    unitPrice,
    weekTotal,
    unitTitleKey: titleKeys.unit,
    tableTitleKey: titleKeys.table,
    unitLabelKey,
  }
}

export type PricingCalculator = ReturnType<typeof usePricingCalculator>
