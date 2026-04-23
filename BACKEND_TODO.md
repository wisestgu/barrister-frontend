# Barrister Claude — Backend Integration Spec

This frontend is fully functional with **mock logic in `src/lib/advisor.ts`**. The backend dev's job is to replace that mock with real Claude API calls and wire the Telegram bot. **API keys must NEVER live in the frontend bundle.**

---

## 1. Stack recommendation

- **Edge runtime**: Supabase Edge Functions (Deno) via Lovable Cloud — easiest, secrets handled automatically.
  Alternative: Node/Express, Hono on Cloudflare Workers, FastAPI.
- **AI**: Anthropic Claude `claude-sonnet-4-5` (or `claude-opus-4`) — 200k context window for the full Nigerian legal corpus.
- **DB** (optional but recommended): Postgres via Lovable Cloud for cases, telegram messages, lawyer directory.
- **Bot**: Telegram Bot API via the Lovable Telegram connector (pollers run as edge functions on a 1-min cron).

---

## 2. Endpoints the frontend already expects

### `POST /api/chat`  (replaces `getAdvisorResponse`)

```jsonc
// Request
{
  "messages": [
    { "role": "user", "content": "Police arrest my brother yesterday" }
  ],
  "language": "pidgin"   // pidgin | english | hausa | yoruba
}

// Response (must match ChatMessage shape)
{
  "content": "Listen well. Police no fit hold...",
  "citations": [
    { "label": "Constitution §35(4)", "source": "1999 Constitution of Nigeria" }
  ],
  "showPetition": true,
  "petitionType": "police"   // police | landlord | employer | general
}
```

The system prompt **must** load Nigeria's: 1999 Constitution, Police Act 2020, Tenancy Laws, Labour Act, Cybercrimes Act, EFCC Act, Recovery of Premises Act. Use Claude's prompt-caching for the corpus to keep cost low.

### `POST /api/petition`  (optional — currently rendered client-side)

If you want server-side rendered DOCX/PDF letters instead of the client-side `.txt` template, expose this. Otherwise keep `generatePetition()` in the frontend.

### `GET /api/lawyers?state=&specialty=&proBono=`

Replace `src/lib/lawyers.ts` mock. Pull from a verified NBA list. Include `id, name, firm, state, specialty[], proBono, phone, languages[], rating, yearsExperience`.

### `POST /api/lawyers/{id}/probono-request`

Body: `{ caseSummary, contact }`. Email/SMS the lawyer.

### `POST /api/cases` / `GET /api/cases` / `PATCH /api/cases/{id}`

Currently localStorage. Move to Postgres once auth is added. Schema:
```
cases: id, user_id, title, topic, description, status, created_at, updated_at
case_events: id, case_id, status, note, created_at
```

---

## 3. Telegram Bot (Lovable Cloud + Telegram connector)

### Frontend already done
- `Try on Telegram` CTA on hero (currently links to `t.me/`).
- Update with your bot's t.me handle once created.

### Backend tasks
1. Create the bot via **@BotFather** on Telegram → get token.
2. In Lovable: enable Cloud, then connect the Telegram connector and paste the token.
3. Create two edge functions:
   - **`telegram-poll`**: Long-polling `getUpdates` loop (~55s budget, scheduled every 1 min by `pg_cron`). Stores incoming messages in `telegram_messages`. See knowledge://telegram for the full template — it's already vetted.
   - **`telegram-respond`**: Triggered by Postgres trigger on `telegram_messages` insert. For each message:
     - Detect language (Claude can auto-detect or use Telegram `from.language_code`).
     - Call your `/api/chat` logic with the message content.
     - Send reply via `POST https://connector-gateway.lovable.dev/telegram/sendMessage`.
     - For voice notes: `getFile` → download via `/file/{path}` → transcribe with ElevenLabs `scribe_v2` → run through chat → optionally TTS reply with ElevenLabs.
4. Tables required (already templated in knowledge://telegram):
   - `telegram_bot_state(id, update_offset)` — singleton offset.
   - `telegram_messages(update_id, chat_id, text, raw_update, created_at)`.

---

## 4. Secrets to configure (in Lovable Cloud → Edge Function Secrets)

- `ANTHROPIC_API_KEY` — Claude
- `ELEVENLABS_API_KEY` — voice STT/TTS (optional but big UX win)
- `TELEGRAM_API_KEY` — auto-injected by the Telegram connector
- `LOVABLE_API_KEY` — auto-injected by Cloud

**Do not** prefix any of these with `VITE_` — that would expose them to the browser.

---

## 5. Security checklist

- [ ] All AI calls server-side; never call Anthropic from the browser.
- [ ] CORS: only allow your published frontend origin in edge function responses.
- [ ] Validate every payload with `zod` before forwarding to Claude.
- [ ] Rate-limit `/api/chat` per IP/user (e.g., 30 req/min) — Claude calls are expensive.
- [ ] Strip PII from logs. Telegram chat IDs are sensitive.
- [ ] Use RLS once auth is on: users only see their own cases.
- [ ] Cache the legal corpus prompt with Anthropic prompt caching — saves 90% on tokens.

---

## 6. Frontend ↔ backend swap points

When your endpoints are live, the **only file** the frontend needs touched is `src/lib/advisor.ts`. Replace `getAdvisorResponse` with:

```ts
export async function getAdvisorResponse(userText, lang) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [{ role: "user", content: userText }],
      language: lang,
    }),
  });
  if (!res.ok) throw new Error("chat failed");
  return res.json();
}
```

If using Lovable Cloud, prefer `supabase.functions.invoke("chat", { body: {...} })` so auth headers are added automatically.

---

## 7. Backend dev TODO (in order)

1. ✅ Approve **Lovable Cloud** so secrets, edge functions and Postgres are available.
2. Create BotFather Telegram bot, connect it via Lovable's Telegram connector.
3. Add `ANTHROPIC_API_KEY` (and `ELEVENLABS_API_KEY`) as edge function secrets.
4. Build edge function `chat` — system prompt with Nigerian law corpus + prompt caching.
5. Build edge functions `telegram-poll` + `telegram-respond` (templates ready in knowledge://telegram).
6. Add Postgres tables: `cases`, `case_events`, `telegram_messages`, `telegram_bot_state`, `lawyers`, `probono_requests`.
7. Enable RLS on all user-owned tables.
8. Optional: ElevenLabs STT for voice notes, TTS for replies in Pidgin/Hausa/Yoruba.
9. Optional: Email integration (Resend) for petition delivery + lawyer pro-bono requests.
10. Replace mocks in `src/lib/advisor.ts`, `src/lib/lawyers.ts`, `src/lib/cases.ts` with live API calls.

That's it. Ship it. 🇳🇬⚖️
