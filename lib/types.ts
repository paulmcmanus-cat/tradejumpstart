// Shared data types for Trade Jumpstart
// Phase 2 types (ApprenticeProfile, EmployerProfile, GamesEvent) are defined here
// but not yet wired to a backend — they serve as a contract for future API integration.

export type TradeType =
  | 'plumbing'
  | 'electrical'
  | 'carpentry-joinery'
  | 'bricklaying'
  | 'plastering'
  | 'painting-decorating'
  | 'heating-engineering'
  | 'roofing'
  | 'tiling'
  | 'landscaping'
  | 'other'

export type UKRegion =
  | 'north-east'
  | 'north-west'
  | 'yorkshire'
  | 'east-midlands'
  | 'west-midlands'
  | 'east-england'
  | 'london'
  | 'south-east'
  | 'south-west'

export type CTECPhase = 'Q2-2026' | 'Q3-2026' | 'Q4-2026'

export interface CTEC {
  id: string
  name: string
  shortName: string
  region: UKRegion
  city: string
  phase: CTECPhase
  isLive: boolean
  hasGamesEvent: boolean
  gamesEventDate?: string
}

// Form submission types

export interface CTECFormData {
  name: string
  college: string
  role: string
  region: UKRegion
  email: string
  phone?: string
  challenges: string
}

export interface ApprenticeFormData {
  name: string
  email: string
  college: string // college name or 'not-enrolled'
  trade: TradeType
}

export interface EmployerFormData {
  name: string
  businessName: string
  businessType: string
  region: UKRegion
  trade: TradeType
  email: string
  isCheckatradeMember: boolean
}

export interface FormResponse {
  success: boolean
  message: string
}

// Phase 2+ types — not yet connected to backend

export interface ApprenticeProfile {
  id: string
  name: string
  email: string
  trade: TradeType
  ctecId: string
  enrollmentYear: number
  checkatradeProfileUrl?: string
  isExpressEnabled: boolean
  hasLaunchKit: boolean
  createdAt: string
}

export interface EmployerProfile {
  id: string
  businessName: string
  checkatradeMemberId?: string
  trade: TradeType
  region: UKRegion
  openToApprentices: boolean
  levyTransferInterest: boolean
  createdAt: string
}

export interface GamesEvent {
  id: string
  ctecId: string
  ctecName: string
  city: string
  date: string
  displayDate: string
  registrationOpen: boolean
  spotsTotal?: number
  spotsRemaining?: number
}
