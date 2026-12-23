import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const config = [
  { ignores: ['dist/**', '.next/**', 'next-env.d.ts'] },
  ...nextVitals,
  ...nextTs,
  // The write-ups are prose; escaping every apostrophe makes them unreadable.
  { rules: { 'react/no-unescaped-entities': 'off' } },
]

export default config
