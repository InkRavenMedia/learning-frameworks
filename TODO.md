# AI Lab — Remaining Work

Frontend-first, ordered checklist. Use `ai-lab.html` as the reference design.
Keep this list updated as work progresses; check an item only after the change
and its relevant verification are complete.

The chat component consistency pass is already complete. Steps 1–13 concern
frontend features and verification, using dummy data without Symfony. Steps
14–16 are deferred backend integration. The footer and other pages can also be
worked on independently of conversation management.

## Phase 1 — Give each conversation its own data

These first four steps expand the original "local conversation model" task.
Here, **model means a data structure**, not a visual component or Vue's
`defineModel` macro. The left sidebar selects a conversation; the center shows
its messages. The right-hand Chat Context Sidebar is not involved in these steps.

### Step 1 — Define the conversation data shape

Work in the chat types/feature layer, not a sidebar component.

- [x] Define local conversation state containing an ID, a title, and its own
      array of messages. Reuse the existing message type.
- [x] Keep the sidebar's ID/title input lightweight; it does not need to receive
      or manage every conversation's messages.
- [x] Represent an unnamed title separately from its localized display fallback,
      so locale changes do not overwrite custom titles.

Done when: the data types describe separate histories, without changing UI behavior.

Verified: the new `ChatConversationState` type is present in
`vue-symfony/frontend/src/types/chat.ts`; the existing display type is unchanged, and
type checking and formatting checks pass. No runtime behavior was changed.

### Step 2 — Add two sample conversations

Work in the chat feature's local demo-data files.

- [x] Add at least two sample conversations with unique IDs and visibly different
      message histories.
- [x] Include representative user and assistant messages using the existing
      roles, modes, statuses, and source structure.
- [x] Provide fresh copies of sample data for initialization and tests, avoiding
      shared mutable arrays between conversation instances.

Done when: each sample owns distinct messages; no API calls are needed.

Verified: `createDemoConversations` is present in
`vue-symfony/frontend/src/features/chat/demo-data/conversations.ts`. Type checking and
formatting pass. A runtime factory check confirms unique conversation IDs,
independent histories, fresh nested data, and mutation isolation between calls.
The demo data is now connected to Chat View; see Step 4 below.

### Step 3 — Create the reactive conversation state

Work in a conversation composable under the chat feature's composables/actions
folder. Do not put this behavior inside sidebar components.

- [x] Initialize the conversations and track a valid active conversation ID.
- [x] Derive the active conversation's messages and the sidebar's summary list.
- [x] Add selection and message-append operations that target a conversation by ID.
- [x] Test that switching the active ID changes the selected history without
      changing either conversation's stored messages.

Done when: the composable exposes the selected history and isolates updates.

Verified: `useChatConversations` owns a fresh empty startup conversation and
the two unchanged sample histories. Its seven tests cover blank startup,
switching, ID-targeted appends, unknown IDs, reactive fallback titles, independent
instances, and preserving startup messages when returning from sample histories.

### Step 4 — Connect the state to Chat View

Work in Chat View and its existing actions composable; keep components focused
on rendering and event wiring.

- [x] Replace the view's single shared message array with conversation state.
- [x] Start with an empty new conversation and show the welcome/suggestions;
      show existing sample histories only after explicit selection.
- [x] Feed the summary list and active ID to the left Conversation Sidebar.
- [x] Feed the active history to the central Chat Messages component.
- [x] Connect the existing conversation-selection event to the selection operation.
- [x] Update submission to append a user message only to the active conversation.
      Keep the current draft/mode behavior and suggestion-to-draft interaction.
- [x] Test switching away and back, sending to different conversations, and the
      welcome/suggestion state for an empty history.

Done when: selecting either sample shows its history, and sending never changes
another conversation's history.

Verified: all 63 focused chat tests across 11 files pass, including the 20
actions, conversation-state, and Chat View tests. Type checking, chat lint,
changed-file formatting, and the production build pass. Welcome and suggestion
tests now exercise the real empty startup state without mocking the samples.
The sample-data file and Chat View template are unchanged by the startup update.

## Phase 2 — Make conversation-management controls work

### Step 5 — Create a new conversation

Startup already creates an empty conversation. This step adds user-triggered
creation through the sidebar's New action.

- [ ] Add an operation that creates a conversation with a unique ID, an unnamed
      title, and an empty history.
- [ ] Connect the sidebar's existing new-conversation event in Chat View.
- [ ] Select the new conversation and show its localized default title, welcome
      section, and suggestions.
- [ ] Test that creating it preserves all existing conversations and histories.

### Step 6 — Rename a conversation

- [ ] Add an accessible rename input/dialog for the selected conversation.
- [ ] Trim the submitted title, reject empty input, and support cancelling.
- [ ] Connect the sidebar's rename event to this flow through feature logic.
- [ ] Test that only the selected title changes and custom titles survive locale
      switching.

### Step 7 — Delete a conversation

- [ ] Add confirmation or an undo option before making deletion final.
- [ ] Connect the sidebar's delete event to the selected conversation.
- [ ] Choose a valid remaining conversation after deletion; provide an empty
      conversation if none remain.
- [ ] Test cancellation, deletion of the active conversation, and deletion of
      the last conversation without losing unrelated histories.

## Phase 3 — Complete the local chat demo

### Step 8 — Simulate assistant responses

- [ ] Add a mock response service separate from rendering components.
- [ ] After submission, add a clearly labeled pending demo response to the
      originating conversation, then update it with a simulated reply.
- [ ] Provide predictable ways to exercise completion, failure, and cancellation.
- [ ] Keep delayed replies attached to their originating conversation when the
      user switches chats; ignore or cancel work for a deleted conversation.
- [ ] Test these transitions and preserve considerate auto-scroll and accessible
      status announcements.

### Step 9 — Display selected source details

- [ ] Add local source-detail data for sample source references.
- [ ] Receive the existing source-selection event from Chat Messages in Chat View.
- [ ] Show the selected source in an accessible details view with keyboard
      closing and appropriate focus handling.
- [ ] Test that each source opens its own details and can be dismissed.

### Step 10 — Connect navigation controls and knowledge statistics

- [ ] Make Explore library navigate to the existing Knowledge route using
      navigation markup, rather than an inert button.
- [ ] Decide where Workspace & backups should lead, then connect it or clearly
      indicate that it is not yet available.
- [ ] Derive ready-document and indexed-chunk counts from local demo data instead
      of the fixed numbers in Chat View.
- [ ] Test the navigation and statistics, including empty knowledge data.

## Phase 4 — Finish shared layout and the other frontend pages

### Step 11 — Add the shared application footer

- [ ] Create App Footer with its own scoped SCSS, based on `ai-lab.html`.
- [ ] Mount it after the main content in App.vue so it appears across pages
      without introducing another main landmark.
- [ ] Add English/German locale keys and a flat translation adapter for its text.
- [ ] Keep demo/storage indicators truthful: no claim of saved messages or a
      connected model while the app remains a session-only demo.
- [ ] Test its presence across routes and locale changes; verify responsive
      layout and chat height so it does not cover or clip the composer.

### Step 12 — Build the remaining frontend pages

Knowledge includes the document library, chunk inspector, and retrieval
playground. Retrieved questions and scope can carry over into Chat.
MCP Tools can inspect and test the simulated tools against that library.
Activity lists and filters actual workspace runs, opens their timelines, and
exports retained records. Do each page as its own small implementation and
review cycle, following the
[page component conventions](#page-component-conventions).

- [ ] Build the Knowledge interface with local demo data, translations, and tests.
- [ ] Build the MCP Tools interface with local demo data, translations, and tests.
- [x] Build the Activity interface with local demo data, translations, and tests.
- [ ] Use appropriate page landmarks; App.vue already owns the main landmark.

## Phase 5 — Verify the frontend before connecting Symfony

### Step 13 — Run the complete frontend checks

- [ ] Replace the starter App test's obsolete "You did it!" assertion with tests
      of the current app, supplying router and localization context.
- [ ] Run the full unit suite, including the new feature tests—not only the
      focused chat suite.
- [ ] Run type checking, lint, changed-file formatting checks, and the production
      build; resolve failures relevant to the completed work.
- [ ] Check English/German switching, keyboard access, screen-reader announcements,
      narrow layouts, reduced motion, and auto-scroll while reading older messages.
- [ ] Walk through the complete demo: create, send, switch, rename, delete,
      inspect a source, navigate to another page, and return to chat.

Done when: the local frontend flows work and their checks pass. This does not yet
mean that real AI responses or durable backend storage are implemented.

## Phase 6 — Symfony/API integration, later

### Step 14 — Agree on the API contracts

- [ ] Specify conversation and message requests/responses, identifiers, and statuses.
- [ ] Specify source details, knowledge statistics, and tool/activity data.
- [ ] Define supported persistence, error, cancellation, and streaming behavior
      before replacing the mock services.

### Step 15 — Connect storage and real responses

- [ ] Implement durable conversation/history storage in Symfony.
- [ ] Add API adapters and replace mock services without moving API calls into
      rendering components.
- [ ] Connect real assistant responses and supported knowledge/tool/activity data.
- [ ] Update demo and storage indicators to reflect actual capabilities.

### Step 16 — Verify asynchronous behavior and integration

- [ ] Handle request loading, errors, retries, cancellation, and streaming where
      supported, with honest and accessible status feedback.
- [ ] Verify conversation isolation when requests finish after switching or deletion.
- [ ] Add integration tests for the connected frontend/backend flows.
- [ ] Re-run frontend checks and review the connected flows before deployment.

## Page component conventions

Use [Chat View](vue-symfony/frontend/src/views/ChatView/ChatView.vue) and
[Chat Main](vue-symfony/frontend/src/components/chat/ChatMain/ChatMain.vue) as references for
component ownership. Give each page the layout its content needs.

### Structure and ownership

- Put route-level composition in `src/views/<Page>View/`. The view lays out the
  page, reads the feature's state, and connects sections to actions. `App.vue`
  owns the shared header, footer, and main landmark. Give the page one primary
  heading that stays available as the content changes.
- Group page-specific sections under `src/components/<feature>/`. Keep private
  children in their owner's `components/` folder. Extract a component when it
  owns a distinct section, interaction, or reusable control. Chat View owns the
  three-column layout and Chat Main owns the transcript and composer.
- Use `<script setup lang="ts">` with typed props and event payloads. Pass data
  down through props, emit user actions up, and use typed `v-model` for editable
  values owned by a parent. When an event name already has a shared constant,
  use it in both the emitter and listener.

### State, copy, and styles

- Keep local UI state, such as a page dialog's open state, with its owner. Put
  reusable behavior and view-data mapping in `src/features/<feature>/` and use
  Pinia stores for shared workspace state. Keep persistence, validation, and
  service calls behind store or feature actions. For example, Chat's composer
  requests a send and the workspace service clears the draft after acceptance.
- Add user-facing copy, including accessible names and error messages, to both
  English and German locale files. Resolve labels through a reactive
  translation composable or receive translated strings through props. Keep
  stored user content separate from localized display labels.
- Keep a component's scoped SCSS beside its Vue file. Follow its existing
  block and element naming and use shared theme variables for colors. Reuse
  `BaseButton` for actions and named `RouterLink` destinations for navigation.
  Mark decorative Lucide icons with `aria-hidden="true"`.

### Behavior and verification

- Preserve access to primary actions when a layout collapses. Chat's mobile
  history reuses the desktop list and workspace state. Check keyboard operation
  and focus restoration for dialogs, and keep shared dialogs in the app's
  modal host. Connect each visible control to its action, or clearly mark it
  unavailable.
- Test important flows using the same stores, router, and localization as the
  running page, with fresh state for each test. Cover relevant empty, pending,
  success, and failure states. For example, a rejected send should leave the
  draft intact and show translated feedback.
- From `vue-symfony/frontend/`, run `npm run build`, `npm run test:unit -- --run`, and
  lint and formatting checks for the changed files. Check the page in the
  browser at narrow and desktop widths and in both supported languages.
