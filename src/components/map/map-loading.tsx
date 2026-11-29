/** Immediate static geographic context while the browser-only map module loads. */
export function MapLoading() {
  return <div className="map-module-loading" data-map-loading="module" role="status"><div className="map-loading-world" aria-hidden="true" /><p>地图加载中 · Opening the map<br /><small>现代地理参照 / Modern geographic context</small></p></div>;
}
export function MapModuleFailure() {
  return <div className="map-module-loading" data-map-loading="failed" role="status"><div className="map-loading-world" aria-hidden="true" /><p>交互地图暂不可用 · Interactive map unavailable<br /><small>仍可阅读事件与故事 / Events and story remain available</small><br /><button onClick={()=>location.reload()}>重新加载 / Reload</button></p></div>;
}
