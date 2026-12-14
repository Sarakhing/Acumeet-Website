import mark from '@/assets/logos/acumeet-mark.svg';
import { TOOLS } from '../content/tools';

const W = 1040;
const H = 300;
const TILE = 72;
const CENTRE = { x: W / 2, y: H / 2 };

/** Tile centres, left to right; the gap in the middle belongs to the Acumeet mark. */
const SPOTS = [
  ['Google Calendar', 70, 150],
  ['Jira', 190, 62],
  ['Outlook Calendar', 190, 238],
  ['Slack', 318, 150],
  ['Zoom', 400, 48],
  ['Google Meet', 640, 48],
  ['Microsoft To Do', 400, 252],
  ['Asana', 640, 252],
  ['Microsoft Teams', 722, 150],
  ['Google Tasks', 850, 62],
  ['Amazon S3', 850, 238],
  ['Azure Blob Storage', 970, 150],
];
const PHONE_SPOTS = [
  ['Google Calendar', 60, 62],
  ['Zoom', 190, 48],
  ['Microsoft Teams', 330, 48],
  ['Slack', 460, 62],
  ['Jira', 60, 238],
  ['Google Meet', 190, 252],
  ['Asana', 330, 252],
  ['Outlook Calendar', 460, 238],
];
const LOGOS = Object.fromEntries(TOOLS.map((t) => [t.name, t.logo]));

/** Hero picture: the tools' logos on white tiles, joined by fine lines to the Acumeet mark. */
export default function ToolOrbit({ compact = false }) {
  const spots = compact ? PHONE_SPOTS : SPOTS;
  const width = compact ? 520 : W;
  const cx = compact ? width / 2 : CENTRE.x;
  return (
    <div aria-hidden="true" className="relative" style={{ width, height: H + 40 }}>
      <svg width={width} height={H} className="absolute inset-0" fill="none">
        {spots.map(([name, x, y]) => (
          <path
            key={name}
            d={`M${cx} ${CENTRE.y} Q${(cx + x) / 2} ${y} ${x} ${y}`}
            stroke="#0b0b12"
            strokeOpacity="0.12"
            strokeDasharray="4 5"
          />
        ))}
      </svg>
      {spots.map(([name, x, y]) => (
        <span
          key={name}
          className="absolute flex items-center justify-center rounded-[20px] border border-border-muted bg-surface-white shadow-mock"
          style={{ width: TILE, height: TILE, left: x - TILE / 2, top: y - TILE / 2 }}
        >
          <img src={LOGOS[name]} alt="" className="size-9 object-contain" />
        </span>
      ))}
      <span
        className="absolute flex size-[108px] items-center justify-center rounded-[30px] border border-border-muted bg-surface-white shadow-window"
        style={{ left: cx - 54, top: CENTRE.y - 54 }}
      >
        <img src={mark} alt="" className="w-14" />
      </span>
    </div>
  );
}
