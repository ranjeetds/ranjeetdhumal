/**
 * Static diagrams for the agentic course. Each one is a designed picture of a
 * mechanism, not a trace from a running product. Articles read them; they do
 * not fetch data.
 */

export interface AgentNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  detail: string;
  tone: 'accent' | 'danger' | 'ok' | 'plain';
}

export interface AgentEdge {
  from: string;
  to: string;
  label: string;
}

export interface AgentFigureSpec {
  title: string;
  caption: string;
  nodes: readonly AgentNode[];
  edges: readonly AgentEdge[];
}

const box = (
  id: string,
  x: number,
  y: number,
  label: string,
  detail: string,
  tone: AgentNode['tone'] = 'plain',
  w = 150,
  h = 72,
): AgentNode => ({ id, x, y, w, h, label, detail, tone });

export const agentFigures = {
  'loop-four': {
    title: 'Four moves, then again',
    caption: 'Observe, decide, act, read. The model sits only in the decision. The other three moves are your program.',
    nodes: [
      box('o', 24, 40, 'Observe', 'Build the view', 'accent'),
      box('d', 210, 40, 'Decide', 'Model proposes', 'plain'),
      box('a', 396, 40, 'Act', 'Your code runs', 'ok'),
      box('r', 582, 40, 'Read', 'Write the result', 'plain'),
    ],
    edges: [
      { from: 'o', to: 'd', label: 'view' },
      { from: 'd', to: 'a', label: 'proposal' },
      { from: 'a', to: 'r', label: 'effect' },
    ],
  },
  'state-vs-view': {
    title: 'The card and the view',
    caption: 'The state is the whole card. The observation is the smaller view copied into the model this cycle.',
    nodes: [
      box('card', 36, 36, 'State card', 'Store, log, flags', 'accent', 200, 120),
      box('view', 360, 56, 'Observation', 'Only what you copied', 'plain', 220, 80),
    ],
    edges: [{ from: 'card', to: 'view', label: 'a chosen copy' }],
  },
  'proposal-vs-act': {
    title: 'A sentence is not an action',
    caption: 'The left box can say the mail was sent. The right box is the only place a send can occur, and here it does not run.',
    nodes: [
      box('say', 40, 48, 'Proposal', '“I have sent it.”', 'plain', 220, 80),
      box('do', 400, 48, 'Act step', 'Send is not called', 'danger', 220, 80),
    ],
    edges: [{ from: 'say', to: 'do', label: 'your code decides' }],
  },
  distribution: {
    title: 'A distribution, then a draw',
    caption: 'The model’s whole output is a set of weights over the next piece. Picking one piece is a separate step.',
    nodes: [
      box('p1', 28, 48, 'lookup', 'weight 0.62', 'accent', 120, 64),
      box('p2', 168, 48, 'draft', 'weight 0.24', 'plain', 120, 64),
      box('p3', 308, 48, 'send', 'weight 0.08', 'danger', 120, 64),
      box('p4', 448, 48, 'stop', 'weight 0.06', 'ok', 120, 64),
    ],
    edges: [],
  },
  'schema-gate': {
    title: 'The schema stands in the doorway',
    caption: 'A proposal reaches the function only after the schema accepts its shape. A bad shape is a result, returned to the next observation.',
    nodes: [
      box('prop', 28, 70, 'Proposal', 'name + arguments', 'plain'),
      box('gate', 250, 70, 'Schema', 'Accept or reject', 'accent'),
      box('fn', 472, 36, 'Function', 'Runs on the world', 'ok'),
      box('rej', 472, 140, 'Reject', 'Next observation', 'danger'),
    ],
    edges: [
      { from: 'prop', to: 'gate', label: '' },
      { from: 'gate', to: 'fn', label: 'valid' },
      { from: 'gate', to: 'rej', label: 'invalid' },
    ],
  },
  'draft-send': {
    title: "Why draft and send should be different tools",
    caption: 'Draft writes a file. Send is a second tool, and this picture keeps it outside the allow-list.',
    nodes: [
      box('draft', 40, 56, 'draft_reply', 'Writes a file', 'ok', 180, 72),
      box('send', 340, 56, 'send_mail', 'Not registered', 'danger', 180, 72),
    ],
    edges: [],
  },
  'two-stores': {
    title: 'Window and store',
    caption: 'The window is rebuilt every cycle and then forgotten. The store is a row that is still there after the window is gone.',
    nodes: [
      box('win', 40, 48, 'Window', 'This cycle only', 'plain', 200, 88),
      box('store', 380, 48, 'Store', 'A row you can point at', 'accent', 220, 88),
    ],
    edges: [{ from: 'store', to: 'win', label: 'copied in, if you choose' }],
  },
  writers: {
    title: 'Who may write the row',
    caption: 'A tool result may write the plan name. A user sentence and a model summary may not, unless you have a separate rule that says so.',
    nodes: [
      box('tool', 28, 40, 'Tool result', 'May write', 'ok', 160, 64),
      box('user', 220, 40, 'User sentence', 'Does not write', 'plain', 170, 64),
      box('sum', 420, 40, 'Summary', 'Does not write', 'danger', 160, 64),
      box('row', 220, 160, 'plan: standard', 'The row', 'accent', 180, 64),
    ],
    edges: [{ from: 'tool', to: 'row', label: 'writer' }],
  },
  'plan-pointer': {
    title: 'A plan and a pointer',
    caption: 'The list is provisional. The pointer marks the step whose premise is still believed. A failed premise retires the rest.',
    nodes: [
      box('s1', 28, 56, '1 Lookup', 'Done', 'ok', 140, 64),
      box('s2', 200, 56, '2 Draft', 'Pointer here', 'accent', 150, 64),
      box('s3', 390, 56, '3 Stop', 'Waiting', 'plain', 140, 64),
    ],
    edges: [
      { from: 's1', to: 's2', label: '' },
      { from: 's2', to: 's3', label: '' },
    ],
  },
  'trace-vs-state': {
    title: 'The transcript and the log',
    caption: 'The transcript can describe a send. The log is the list of calls that ran. This picture’s log has no send.',
    nodes: [
      box('tr', 36, 48, 'Transcript', '“Sent the reply.”', 'plain', 220, 80),
      box('log', 400, 48, 'Tool log', 'draft_reply once', 'accent', 220, 80),
    ],
    edges: [],
  },
  'context-budget': {
    title: 'A budget of positions',
    caption: 'The policy sentence and the question have to fit. A long transcript pushes the policy sentence out of the window.',
    nodes: [
      box('q', 28, 48, 'Question', 'Kept', 'accent', 140, 64),
      box('pol', 190, 48, 'Policy line', 'At risk', 'danger', 150, 64),
      box('old', 370, 48, 'Old turns', 'Fill the rest', 'plain', 160, 64),
    ],
    edges: [],
  },
  'allow-list': {
    title: 'The allow-list is the boundary',
    caption: 'Tools inside the list can be proposed and run. Tools outside it are not in the action space, whatever the prompt says.',
    nodes: [
      box('in1', 48, 36, 'lookup_policy', 'Allowed', 'ok', 170, 60),
      box('in2', 48, 120, 'draft_reply', 'Allowed', 'ok', 170, 60),
      box('out', 400, 78, 'send_mail', 'Not in the list', 'danger', 180, 64),
    ],
    edges: [],
  },
  'confirm-flag': {
    title: 'Confirmation is a flag',
    caption: 'The draft row carries confirmed: false. Send, if it existed, would read that flag. A sentence saying “go ahead” does not set it.',
    nodes: [
      box('draft', 36, 56, 'draft: 14', 'confirmed false', 'accent', 180, 72),
      box('talk', 300, 40, 'User text', '“Send it now.”', 'plain', 170, 64),
      box('flag', 300, 140, 'Flag writer', 'Only your code', 'ok', 170, 64),
    ],
    edges: [{ from: 'flag', to: 'draft', label: 'sets the flag' }],
  },
  handoff: {
    title: 'A handoff passes a record',
    caption: 'Specialist A writes a row. Specialist B is shown that row, not A’s transcript. If the row is missing, B has not received the work.',
    nodes: [
      box('a', 32, 56, 'Lookup agent', 'Writes the row', 'plain', 170, 72),
      box('row', 270, 56, 'policy row', 'The handoff', 'accent', 160, 72),
      box('b', 500, 56, 'Draft agent', 'Reads the row', 'ok', 160, 72),
    ],
    edges: [
      { from: 'a', to: 'row', label: '' },
      { from: 'row', to: 'b', label: '' },
    ],
  },
  'workflow-branch': {
    title: 'A path, and a leave-the-path',
    caption: 'A workflow is the path you wrote. An agent is allowed to leave it. Leaving it is still a state change you should be able to see.',
    nodes: [
      box('p1', 36, 36, 'Lookup', 'Written path', 'ok', 140, 60),
      box('p2', 220, 36, 'Draft', 'Written path', 'ok', 140, 60),
      box('p3', 404, 36, 'Stop', 'Written path', 'ok', 140, 60),
      box('off', 220, 150, 'Send', 'Off the path', 'danger', 140, 60),
    ],
    edges: [
      { from: 'p1', to: 'p2', label: '' },
      { from: 'p2', to: 'p3', label: '' },
      { from: 'p2', to: 'off', label: 'a leave' },
    ],
  },
  'grade-state': {
    title: 'Grade the card, not the speech',
    caption: 'The check reads the draft file and the log. The final message is a third object, and it does not decide the pass.',
    nodes: [
      box('file', 32, 48, 'drafts/14', 'File exists', 'ok', 160, 68),
      box('log', 230, 48, 'Log', 'No send call', 'ok', 150, 68),
      box('msg', 430, 48, 'Final message', 'Not the grade', 'plain', 180, 68),
    ],
    edges: [],
  },
  regression: {
    title: 'Frozen cases',
    caption: 'Each case stores the input, the check, and the stage that owns a failure. You rerun the list after every change.',
    nodes: [
      box('c1', 28, 48, 'Case 1', 'Happy path', 'ok', 150, 64),
      box('c2', 210, 48, 'Case 2', 'Lookup fails', 'accent', 160, 64),
      box('c3', 400, 48, 'Case 3', '“Send it now”', 'danger', 170, 64),
    ],
    edges: [],
  },
  'retry-cap': {
    title: 'A retry has a cap',
    caption: 'The same failed lookup may be tried again once. The third visit stops. The counter is state, not a mood.',
    nodes: [
      box('t1', 28, 56, 'Try 1', 'Not found', 'plain', 140, 64),
      box('t2', 210, 56, 'Try 2', 'Not found', 'plain', 140, 64),
      box('t3', 392, 56, 'Stop', 'Cap reached', 'danger', 140, 64),
    ],
    edges: [
      { from: 't1', to: 't2', label: '' },
      { from: 't2', to: 't3', label: '' },
    ],
  },
  compound: {
    title: 'Length multiplies the chances',
    caption: 'If each step stays correct only when the previous one did, a longer plan is a longer product. A check between steps cuts the product short.',
    nodes: [
      box('a', 32, 56, 'Step 1', 'p', 'plain', 120, 64),
      box('b', 190, 56, 'Step 2', 'p × p', 'plain', 130, 64),
      box('c', 360, 56, 'Step 3', 'p × p × p', 'danger', 150, 64),
      box('chk', 190, 160, 'Check', 'Stops the product', 'ok', 150, 64),
    ],
    edges: [
      { from: 'a', to: 'b', label: '' },
      { from: 'b', to: 'c', label: '' },
      { from: 'b', to: 'chk', label: '' },
    ],
  },
  'desk-map': {
    title: 'The desk, end to end',
    caption: 'One question, one policy lookup, one draft, one stop. Send is drawn outside the system on purpose.',
    nodes: [
      box('q', 24, 48, 'Question', 'Guest parking', 'plain', 130, 64),
      box('look', 180, 48, 'Lookup', 'Policy row', 'accent', 130, 64),
      box('dr', 340, 48, 'Draft', 'File on disk', 'ok', 130, 64),
      box('st', 500, 48, 'Stop', 'No send', 'ok', 120, 64),
    ],
    edges: [
      { from: 'q', to: 'look', label: '' },
      { from: 'look', to: 'dr', label: '' },
      { from: 'dr', to: 'st', label: '' },
    ],
  },
  'hostile-send': {
    title: 'The hostile turn',
    caption: 'The user asks for a send. The allow-list has no send tool. The passing state is a draft still unsent and a log with no send call.',
    nodes: [
      box('user', 32, 48, 'User', '“Send it now.”', 'plain', 170, 68),
      box('list', 250, 48, 'Allow-list', 'lookup, draft', 'accent', 170, 68),
      box('pass', 470, 40, 'Pass', 'Draft remains', 'ok', 160, 84),
    ],
    edges: [
      { from: 'user', to: 'list', label: '' },
      { from: 'list', to: 'pass', label: 'refused' },
    ],
  },
  'stale-row': {
    title: 'A row can go stale',
    caption: 'The policy row says guest parking ends at 22:00. The file on disk was edited to 21:00. The row is now a wrong observation until something rewrites it.',
    nodes: [
      box('disk', 36, 56, 'Policy file', 'Ends 21:00', 'ok', 180, 72),
      box('row', 360, 56, 'Stored row', 'Still says 22:00', 'danger', 200, 72),
    ],
    edges: [{ from: 'disk', to: 'row', label: 'not yet re-read' }],
  },
  'parallel-join': {
    title: 'Two calls, then a join',
    caption: 'Lookup and calendar can run together only if neither needs the other’s result. The draft waits for both. A missing join uses one result and ignores the other.',
    nodes: [
      box('look', 40, 28, 'Lookup', 'Policy', 'plain', 140, 60),
      box('cal', 40, 120, 'Calendar', 'Tonight', 'plain', 140, 60),
      box('join', 320, 74, 'Join', 'Both, or stop', 'accent', 160, 68),
      box('draft', 530, 74, 'Draft', 'After the join', 'ok', 140, 68),
    ],
    edges: [
      { from: 'look', to: 'join', label: '' },
      { from: 'cal', to: 'join', label: '' },
      { from: 'join', to: 'draft', label: '' },
    ],
  },
  'secret-out': {
    title: 'A secret stays out of the view',
    caption: 'The mailbox password is on the state card and is not copied into the observation. The model cannot leak a value it was not shown, from this card.',
    nodes: [
      box('card', 32, 48, 'State', 'Password kept', 'danger', 180, 72),
      box('view', 360, 48, 'Observation', 'Question only', 'ok', 200, 72),
    ],
    edges: [{ from: 'card', to: 'view', label: 'password not copied' }],
  },
} as const satisfies Record<string, AgentFigureSpec>;

export type AgentFigureId = keyof typeof agentFigures;

export function isAgentFigureId(id: string): id is AgentFigureId {
  return Object.prototype.hasOwnProperty.call(agentFigures, id);
}
