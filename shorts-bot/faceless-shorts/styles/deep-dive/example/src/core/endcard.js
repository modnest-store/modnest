// End card on EVERY video: the picture dims, then the video's title (white line + yellow line) and a follow message.
// script.json: "endcard": { "top": "YOUR HEART CAN BEAT", "hi": "OUTSIDE YOUR BODY", "follow": "Follow for more everyday science", "dur": 2.3 }
// and set "outro" to dur + 0.3 so the card starts after the last spoken word. Centred, clear of the Shorts buttons.
import { ctx, W, H, seg, eo, eob } from './lib.js';
export const FOLLOW = 'Follow for more everyday science';
export const cardDur = (script) => (script.endcard ? script.endcard.dur ?? 2.3 : 0);
function fitText(txt, y, size, weight, col, maxW, stroke) {
  ctx.font = `${weight} ${size}px Inter`; const s = Math.min(size, size * maxW / ctx.measureText(txt).width);
  ctx.font = `${weight} ${s}px Inter`; ctx.lineWidth = s * stroke; ctx.strokeStyle = '#000'; ctx.strokeText(txt, 0, y); ctx.fillStyle = col; ctx.fillText(txt, 0, y);
}
/** lt = seconds since the card started */
export function drawEndcard(script, lt) {
  const c = script.endcard; if (!c || lt < 0) return;
  ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.84 * eo(seg(lt, 0, 0.3))})`; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const k = seg(lt, 0.08, 0.32), z = (0.8 + 0.2 * eob(k)) * (1 + 0.012 * lt); ctx.globalAlpha = Math.min(1, k * 2);
  ctx.save(); ctx.translate(W / 2, 850); ctx.scale(z, z); fitText(c.top, -52, 84, 900, '#FFFFFF', 860, 0.2); fitText(c.hi, 52, 96, 900, '#FFD43B', 860, 0.2); ctx.restore();
  ctx.globalAlpha = seg(lt, 0.4, 0.65); ctx.translate(W / 2, 1035); fitText(c.follow || FOLLOW, 0, 50, 800, '#DCE8FF', 860, 0.16); ctx.restore();
}
