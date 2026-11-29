import { useExpeditionStore } from '@/stores/expedition-store';
import { eventById } from '@/engines/narrative-timeline';
let alignmentFrame = 0;
export function narrativeOffset() {
  return Number.parseFloat(document.documentElement.style.getPropertyValue('--narrative-bar-height')) || (innerWidth <= 900 ? 100 : 64);
}
export function navigateStoryEvent(id: string, push = true, anchorId?: string) {
  const event = eventById(id); if (!event) return;
  const node = document.getElementById(anchorId ?? event.anchorId); if (!node) return;
  if (push && location.hash !== `#${event.anchorId}`) history.pushState(null, '', `#${event.anchorId}`);
  useExpeditionStore.getState().selectNarrativeEvent(id, 'story');
  const align = () => { if (node.isConnected && useExpeditionStore.getState().mode === 'story') window.scrollTo({ top: node.getBoundingClientRect().top + scrollY - narrativeOffset() - 8, behavior: 'instant' }); };
  align();
  // Event titles can change the compact bar's height. Align again after React and ResizeObserver.
  cancelAnimationFrame(alignmentFrame);
  alignmentFrame = requestAnimationFrame(() => { alignmentFrame = requestAnimationFrame(align); });
}
