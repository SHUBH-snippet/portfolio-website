import type { Architecture } from '@/lib/diagram'

/**
 * The only diagram here describing a platform rather than an application, and
 * the only one describing work other people depended on. Four columns — the
 * widest grid in the set, which is why the outbound integration sits on the
 * bottom row where it has room.
 */
export const architecture: Architecture = {
  summary:
    'A request enters through a Service Catalog item, becomes a record in ServiceNow, and where it needs something from outside the platform a Script Include makes an outbound REST call. Approvals and task generation run alongside in Flow Designer rather than blocking the submission.',
  nodes: [
    {
      id: 'requester',
      label: 'Requester',
      sub: 'Service Catalog',
      col: 0,
      row: 1,
      kind: 'client',
    },
    {
      id: 'snow',
      label: 'ServiceNow',
      sub: 'incident · change',
      col: 1,
      row: 1,
      kind: 'service',
      decision: {
        why: 'The catalog forms started as the shortest path to a record and grew a field for every edge case anyone raised, until submitting a routine request meant reading a form that was mostly irrelevant to it.',
        chose: 'Client Scripts and UI policies to make the form respond to what has been answered so far, so a field appears when it applies and is required only when it is actually needed.',
        tradeoff: 'Logic in a Client Script runs in the browser and is bypassable — an import or an integration writing the same record sees none of it, so anything that genuinely must hold lives in a Business Rule as well.',
        wouldDo: 'Decide that split up front rather than per field. I ended up with a couple of rules enforced in two places and one enforced only on the form, which is the version that eventually let bad data through.',
      },
    },
    {
      id: 'flow',
      label: 'Flow Designer',
      sub: 'approvals · tasks',
      col: 2,
      row: 0,
      kind: 'service',
      decision: {
        why: 'Change requests were waiting on a person to notice them and hand them to the next person. The delay was never the work; it was the gap between someone finishing and someone else finding out.',
        chose: 'Flow Designer for the sequenced parts — approvals, task generation, notifications — and Business Rules only for logic that has to run on every write no matter what triggered it.',
        tradeoff: 'A flow is easy to read and harder to reason about under load: it runs asynchronously, so a record can be looked at in the moment between being created and its tasks existing.',
        wouldDo: 'Draw the boundary as a rule instead of case by case — anything a process owner should be able to read goes in a flow, anything protecting data integrity goes in a rule. Deciding that once would have saved re-litigating it.',
      },
    },
    {
      id: 'script',
      label: 'Script Include',
      sub: 'outbound REST',
      col: 2,
      row: 2,
      kind: 'service',
      decision: {
        why: 'The first integration was written inline in the Business Rule that needed it. The second needed the same authentication and the same error handling, and copying it was obviously the wrong answer.',
        chose: 'A Script Include wrapping the REST call — one place for the endpoint, the credentials and the response handling — called from wherever the trigger happens to be.',
        tradeoff: 'One more layer between the record and the request, and a change to the shared helper touches every caller at once.',
        wouldDo: 'Handle failure properly from the start. The first version treated any non-200 as a failure and dropped it; retrying a timeout and logging what was actually sent came later, after a silent failure took real time to find.',
      },
    },
    {
      id: 'external',
      label: 'External system',
      sub: 'third-party API',
      col: 3,
      row: 2,
      kind: 'external',
      decision: {
        why: 'The platform is not the only system involved, and the systems on the other side are neither reliable nor mine to fix. Some of them return a 200 with an error in the body.',
        chose: 'Treat every boundary as untrusted: validate the response shape before mapping it onto a record, and log the request and the response so a disagreement about what was sent is answerable rather than a debate.',
        tradeoff: 'Logging integration payloads means being deliberate about what goes into a log, because the easiest thing to write down is the thing you should not be storing.',
        wouldDo: 'Version the mapping. When a field on their side changed meaning, nothing broke loudly — records simply started being subtly wrong, which is the failure mode that costs the most to unpick.',
      },
    },
  ],
  edges: [
    { from: 'requester', to: 'snow', label: 'submit' },
    { from: 'snow', to: 'flow', label: 'trigger', async: true },
    { from: 'snow', to: 'script', label: 'call' },
    { from: 'script', to: 'external', label: 'POST · GET' },
  ],
  happyPath: ['requester', 'snow', 'script', 'external'],
}
