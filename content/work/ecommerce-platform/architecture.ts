import type { Architecture } from '@/lib/diagram'

/**
 * Two client surfaces, one API, and the decision this project is actually about:
 * putting the rules that protect money and stock in the database rather than in
 * application code that has to remember to check them.
 */
export const architecture: Architecture = {
  summary:
    'A checkout goes from the storefront to the Express API, which verifies the session and writes the order to SQL inside a transaction. The admin panel is the same API with a role check, not a second backend.',
  nodes: [
    {
      id: 'admin',
      label: 'Admin panel',
      sub: 'products · orders',
      col: 0,
      row: 0,
      kind: 'client',
      decision: {
        why: 'The admin side needs almost exactly the endpoints the storefront needs, read the other way round — every product, every order, rather than mine.',
        chose: 'The same API with a role check, and a separate route prefix so an admin-only endpoint is visible as one when reading the router.',
        tradeoff: 'A bug in a shared endpoint is a bug on both surfaces at once, and the shape of a response ends up being a compromise between two different callers.',
        wouldDo: 'Split the read models. The admin order list and the customer order list stopped being the same query fairly quickly, and I kept them married longer than the sharing was worth.',
      },
    },
    {
      id: 'store',
      label: 'Storefront',
      sub: 'React · cart',
      col: 0,
      row: 1,
      kind: 'client',
    },
    {
      id: 'api',
      label: 'Express API',
      sub: 'REST · sessions',
      col: 1,
      row: 1,
      kind: 'service',
      decision: {
        why: 'Checkout is several writes that only make sense together: create the order, attach its lines, decrement stock, clear the cart. Any subset of those succeeding leaves the shop in a state nobody can reason about.',
        chose: 'One database transaction around the whole of checkout, with the stock check inside it rather than before it — checking first and writing after is a race, and it is a race that sells stock twice.',
        tradeoff: 'A transaction holds a connection for its duration, so a slow checkout consumes a limited resource and the pool size becomes something I have to think about.',
        wouldDo: 'Make the endpoint idempotent with a client-supplied key. It is currently safe against a crash mid-checkout and not safe against a customer double-clicking Pay, which is the failure that would actually happen.',
      },
    },
    {
      id: 'auth',
      label: 'Auth & roles',
      sub: 'login · signup',
      col: 2,
      row: 0,
      kind: 'service',
      decision: {
        why: 'Two things get confused constantly and cost a project dearly when they are: proving who someone is, and deciding what they are allowed to do. Mixing them is how an ordinary account ends up able to read the admin order list.',
        chose: 'Server-side sessions with the role stored on the user record and read on each request, so revoking access takes effect immediately rather than whenever a token happens to expire.',
        tradeoff: 'Every request costs a session lookup, and the server holds state — which is the thing a stateless token is chosen to avoid.',
        wouldDo: 'Keep sessions; for a shop, being able to log someone out right now is worth more than statelessness. What I would change is hashing cost — I picked the default rather than measuring what the machine could actually afford.',
      },
    },
    {
      id: 'db',
      label: 'SQL database',
      sub: 'orders · stock',
      col: 2,
      row: 1,
      kind: 'store',
      decision: {
        why: 'An order is not a document. It is rows in several tables that must agree with each other, and it has to still agree after a crash halfway through writing it.',
        chose: 'A relational schema with foreign keys, NOT NULL and a check constraint keeping stock at or above zero. The rule lives next to the data, so it holds for anything that writes — including a script I run by hand at 1am.',
        tradeoff: 'The schema is rigid. Adding a product attribute is a migration rather than an extra key, and I wrote more migrations on this project than on the other three combined.',
        wouldDo: 'Store money as integer minor units from the start. I used a float early on, watched a total come out a paisa short, and migrating a column every row depends on is a lesson you only need once.',
      },
    },
  ],
  edges: [
    { from: 'store', to: 'api', label: 'checkout' },
    { from: 'admin', to: 'api', label: 'manage' },
    { from: 'api', to: 'auth', label: 'verify' },
    { from: 'api', to: 'db', label: 'SQL' },
  ],
  happyPath: ['store', 'api', 'db'],
}
