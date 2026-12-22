import { useContent } from "@/i18n/useContent";

const Node = ({ x, y, w = 116, label, tone }: { x: number; y: number; w?: number; label: string; tone?: string }) => (
  <g>
    <rect x={x - w / 2} y={y - 20} width={w} height={40} rx={6} className={tone ?? "topo-node"} />
    <text x={x} y={y + 5} textAnchor="middle" className="topo-label">
      {label}
    </text>
  </g>
);

const coresX = [160, 360];

/**
 * Schéma du projet « Infrastructure réseau d'entreprise ». Au chargement, un flux
 * autorisé traverse le réseau et un flux non autorisé s'arrête au pare-feu.
 */
export const Topology = () => {
  const { t } = useContent();
  const { topology, topologyAlt, topologyCaption } = t.hero;

  return (
    <figure>
      <svg viewBox="0 0 520 470" role="img" aria-label={topologyAlt} className="h-auto w-full">
        <g className="topo-link">
          <path d="M260 40V130M260 130H430M260 130L160 250M260 130L360 250" />
          <path d="M160 250H360M160 250V370M160 250L360 370" />
        </g>
        <g className="topo-link" strokeDasharray="5 5">
          <path d="M360 250V370M360 250L160 370" />
        </g>

        <circle r="6" className="topo-packet topo-allowed" />
        <circle r="6" className="topo-packet topo-denied" />

        <Node x={260} y={40} label={topology.internet} />
        <Node x={260} y={130} w={136} label={topology.firewall} tone="topo-firewall" />
        <Node x={440} y={130} w={100} label={topology.dmz} tone="topo-dmz" />
        {coresX.map((x, i) => (
          <Node key={x} x={x} y={250} w={104} label={`${topology.core} ${i + 1}`} />
        ))}
        <text x={260} y={240} textAnchor="middle" className="topo-note">
          OSPF
        </text>
        <text x={260} y={270} textAnchor="middle" className="topo-note">
          HSRP
        </text>
        {coresX.map((x, i) => (
          <g key={x}>
            <Node x={x} y={370} w={104} label={`${topology.access} ${i + 1}`} />
            <text x={x} y={416} textAnchor="middle" className="topo-note">
              {topology.zones[i]}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-sm text-muted-foreground">{topologyCaption}</figcaption>
    </figure>
  );
};
