export const SITE_URL = 'https://www.viniciusrb.dev'
export const WHATSAPP_NUMBER =
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '') || '5547988903621'
export const SITE_NAME = 'Vinicius Rolim Barbosa'
export const SITE_TITLE = 'Vinicius Rolim Barbosa — Engenheiro de Software Sênior'
export const SITE_DESCRIPTION =
  'Engenheiro de Software Sênior com 6 anos de experiência em .NET, arquitetura distribuída, integrações, machine learning e IA aplicada. Modernização de ERP, módulo Financeiro e automação de sistemas críticos.'

// Resume downloads, one per language. A single-column, text-based PDF that works for people and for ATS.
export const CV_FILES = {
  pt: '/Vinicius-Rolim-Barbosa-CV-PT.pdf',
  en: '/Vinicius-Rolim-Barbosa-Resume-EN.pdf',
} as const
