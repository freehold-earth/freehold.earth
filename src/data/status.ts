// The single source of truth for "what exists". Every item cites where in
// https://github.com/freehold-earth/freehold the state can be verified.
// Update an item's state here when it changes; every page follows.

export type StatusState = 'preview' | 'in-development' | 'planned';

export interface StatusItem {
  id: string;
  label: string;
  state: StatusState;
  /** Repo path, `tag:<name>`, or https URL proving the state. */
  source: string;
  /** Where a reader can see it, when it exists. */
  link?: string;
}

export const STATE_LABEL: Record<StatusState, string> = {
  preview: 'Developer preview',
  'in-development': 'In development',
  planned: 'Planned',
};

const TREE = 'https://github.com/freehold-earth/freehold/tree/main';
const BLOB = 'https://github.com/freehold-earth/freehold/blob/main';

// Ordered as the Build page reads: storage, agent, rules, enforcement, proofs,
// identity, operator tools, then the demo and ways to run it.
export const STATUS: readonly StatusItem[] = [
  {
    id: 'context-store',
    label: 'Encrypted local storage',
    state: 'preview',
    source: 'context-store/README.md',
    link: `${TREE}/context-store`,
  },
  {
    id: 'multi-device-sync',
    label: 'Sync between your devices',
    state: 'in-development',
    source: 'context-store/src/sync/crdt-sync.ts',
  },
  {
    id: 'agent',
    label: 'Personal AI agent',
    state: 'preview',
    source: 'agent/README.md',
    link: `${TREE}/agent`,
  },
  {
    id: 'bring-your-own-model',
    label: 'Choose your own open model',
    state: 'preview',
    source: 'agent/README.md',
    link: `${TREE}/agent`,
  },
  {
    id: 'local-models',
    label: 'Local model out of the box',
    state: 'in-development',
    source: 'docs/decisions/006-agent-runtime-targets-and-mobile-story.md',
  },
  {
    id: 'phone-agent',
    label: 'Agent on your phone',
    state: 'planned',
    source: 'docs/decisions/006-agent-runtime-targets-and-mobile-story.md',
  },
  {
    id: 'spal-spec',
    label: 'A language for your privacy rules',
    state: 'preview',
    source: 'spec/README.md',
    link: `${TREE}/spec`,
  },
  {
    id: 'compute-locality',
    label: 'Rules for where your data is processed',
    state: 'preview',
    source: 'agent/README.md',
    link: `${TREE}/agent`,
  },
  {
    id: 'policy-templates',
    label: 'Ready-made privacy policies',
    state: 'planned',
    source: 'docs/concepts/manifesto.md',
  },
  {
    id: 'enforcement-contracts',
    label: 'Policy enforcement contracts',
    state: 'preview',
    source: 'contracts/README.md',
    link: `${TREE}/contracts`,
  },
  {
    id: 'zk-proofs',
    label: 'Zero-knowledge proof service',
    state: 'preview',
    source: 'zkp/README.md',
    link: `${TREE}/zkp`,
  },
  {
    id: 'identity-didkey',
    label: 'Self-owned identity (did:key)',
    state: 'preview',
    source: 'identity/README.md',
    link: `${TREE}/identity`,
  },
  {
    id: 'one-time-ids',
    label: 'One-time identities',
    state: 'preview',
    source: 'identity/src/did.ts',
    link: `${TREE}/identity`,
  },
  {
    id: 'authorisation-records',
    label: 'Prove it was you, when you choose',
    state: 'preview',
    source: 'identity/src/did.ts',
    link: `${TREE}/identity`,
  },
  {
    id: 'link-proof',
    label: 'Prove it was you, anonymously',
    state: 'planned',
    source: 'docs/concepts/identity-privacy-model.md',
  },
  {
    id: 'shielded-funding',
    label: 'Untraceable funding for one-time IDs',
    state: 'planned',
    source: 'identity/src/funding.ts',
  },
  {
    id: 'identity-passport',
    label: 'Verified identity credentials',
    state: 'planned',
    source: 'docs/decisions/008-positioning-nightframes-passport.md',
  },
  {
    id: 'operator-proxy',
    label: 'Command line tool and proxy for operators',
    state: 'preview',
    source: 'docs/operators/proxy.md',
    link: `${BLOB}/docs/operators/proxy.md`,
  },
  {
    id: 'terms-receipts',
    label: 'Signed receipts for the terms a service accepted',
    state: 'preview',
    source: 'spec/protocols/terms-receipt.md',
    link: `${BLOB}/spec/protocols/terms-receipt.md`,
  },
  {
    id: 'age-proof-demo',
    label: 'Age-proof demo',
    state: 'preview',
    source: 'demo/README.md',
    link: `${TREE}/demo`,
  },
  {
    id: 'one-click-install',
    label: 'One-click install',
    state: 'planned',
    source: 'docs/architecture/technical-appendix.md',
  },
  {
    id: 'community-node-kit',
    label: 'Community node kit',
    state: 'planned',
    source: 'docs/concepts/manifesto.md',
  },
];

export function getStatus(id: string): StatusItem {
  const item = STATUS.find((s) => s.id === id);
  if (!item) throw new Error(`Unknown status id: ${id}`);
  return item;
}

export function byState(state: StatusState): StatusItem[] {
  return STATUS.filter((s) => s.state === state);
}

/** Where a reader can check an item: its link if it has one, else its source. */
export function statusHref(item: StatusItem): string {
  if (item.link) return item.link;
  const path = item.source.split('#')[0];
  if (path.startsWith('https://')) return path;
  if (path.startsWith('tag:'))
    return `${TREE.replace('/tree/main', '')}/releases/tag/${path.slice(4)}`;
  return `${BLOB}/${path}`;
}
