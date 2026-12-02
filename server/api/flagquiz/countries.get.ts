import countries from 'i18n-iso-countries'
import da from 'i18n-iso-countries/langs/da.json'
import en from 'i18n-iso-countries/langs/en.json'

countries.registerLocale(da)
countries.registerLocale(en)

// Afhængige områder og lignende, der ikke fungerer som quiz-svar
const EXCLUDE = new Set([
  'AX',
  'AS',
  'AI',
  'AQ',
  'AW',
  'BM',
  'BV',
  'IO',
  'KY',
  'CX',
  'CC',
  'CK',
  'CW',
  'FK',
  'FO',
  'GF',
  'PF',
  'TF',
  'GI',
  'GL',
  'GP',
  'GU',
  'GG',
  'HM',
  'HK',
  'IM',
  'JE',
  'MO',
  'MQ',
  'YT',
  'MS',
  'NC',
  'NU',
  'NF',
  'MP',
  'PN',
  'PR',
  'RE',
  'BL',
  'SH',
  'MF',
  'PM',
  'SX',
  'GS',
  'SJ',
  'TK',
  'TC',
  'UM',
  'VG',
  'VI',
  'WF',
  'EH',
  'BQ',
])

export default defineEventHandler((event) => {
  const { lang } = getQuery(event)
  const locale = lang === 'da' ? 'da' : 'en'

  setHeader(event, 'Cache-Control', 'public, max-age=86400')

  return Object.entries(countries.getNames(locale, { select: 'official' }))
    .filter(([code]) => !EXCLUDE.has(code))
    .map(([code, name]) => ({
      name,
      flag: `/flags/${code.toLowerCase()}.svg`,
    }))
})
