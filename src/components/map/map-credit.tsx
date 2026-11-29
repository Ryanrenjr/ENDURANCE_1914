import type { Locale } from '@/types/expedition';
export function MapCredit({ locale }: { locale: Locale }) {
  return <p className="map-relief-credit"><a href="https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/" target="_blank" rel="noreferrer">Natural Earth / CleanTOPO2</a> · {locale === 'zh' ? '现代概化地形与海底地形，非1915年海冰' : 'Modern generalized relief / ocean bottom, not 1915 sea ice'}</p>;
}
