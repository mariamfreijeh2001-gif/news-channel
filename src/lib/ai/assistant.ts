import 'server-only';
import Anthropic from '@anthropic-ai/sdk';

/**
 * Editorial AI assistant. Every task returns a *suggestion* for a human to
 * accept, edit or discard; nothing here writes to the database or publishes.
 * Models are set in .env (AI_MODEL_DEFAULT / AI_MODEL_FAST).
 */
export const AI_TASKS = ['headlines', 'summary', 'seo', 'outline', 'proofread', 'translate', 'caption', 'newsletter_blurb', 'social_posts', 'fact_check_questions', 'research_brief'] as const;
export type AiTask = (typeof AI_TASKS)[number];

const STYLE = `House style: British spelling; plain, specific sentences; no marketing adjectives (world-class, cutting-edge, seamless, revolutionary, game-changing); no exclamation marks; name sources; never invent people, quotes, statistics, awards or customers. When something cannot be verified, say so in square brackets like [verify: ...]. Output in the same language as the input unless the task says otherwise.`;

const PROMPTS: Record<AiTask, (ctx: Ctx) => string> = {
  headlines: (c) => `Suggest 6 headlines for the article below, each under 80 characters, in the register of a serious technology and business publication (think Financial Times or MIT Technology Review, not a tabloid). Vary the angle: one news-style, one analytical, one question, one with a concrete number from the text if there is one. Then suggest 2 subtitles (deks) of 15–25 words. Return plain text, numbered.\n\n${c.text}`,
  summary: (c) => `Write (1) a 30–40 word excerpt for listings and (2) three key facts, each one sentence with the figure or claim and the source named in the text. Only use facts present in the article; mark anything unsupported with [verify]. Plain text.\n\n${c.text}`,
  seo: (c) => `Produce for this article: an SEO title (max 60 characters, no clickbait), a meta description (120–155 characters), a URL slug (lowercase, hyphens, 3–8 words), 5 topic tags (lowercase), and 3 internal-link anchor suggestions describing which existing section or company page they should point to. Plain text with labels.\n\n${c.text}`,
  outline: (c) => `Create a reporting outline for an article with this working title and notes. Include: angle in one sentence; 5–7 section headings with one line each on what evidence they need; a list of primary sources to consult (official documents, filings, standards, regulators) with what to look for; three interview questions for a named role (not a named person); and an "unknowns" list of claims that must be verified before publication. Plain text.\n\n${c.text}`,
  proofread: (c) => `Proofread the text. Return a corrected version first, then a short bullet list of the changes (spelling, grammar, punctuation, British spelling, clarity). Do not change meaning, add facts, or reword quotes. Flag any sentence that makes an unsupported claim with [verify].\n\n${c.text}`,
  translate: (c) =>
    `Translate the following ${c.sourceLocale === 'ar' ? 'Arabic' : 'English'} article into ${c.targetLocale === 'ar' ? 'Modern Standard Arabic suitable for Gulf readers (not colloquial), keeping proper nouns, product names and figures exactly as given, and keeping Latin-script brand names in Latin script' : 'clear British English'}. Preserve paragraph breaks and headings. Return only the translation, as HTML if the input is HTML.\n\n${c.text}`,
  caption: (c) => `Write an alt text (under 125 characters, literal description, no "image of") and a caption (one sentence, who/what/where) for a photograph described as follows. If the description does not say who took it, add a placeholder line "Credit: [confirm photographer/licence]".\n\n${c.text}`,
  newsletter_blurb: (c) => `Write a newsletter item for this article: a 2–3 sentence blurb (max 60 words) that says what happened and why it matters, in the voice of an editor speaking to busy professionals in the Gulf, followed by a 4–6 word link label. Plain text.\n\n${c.text}`,
  social_posts: (c) => `Draft social posts for this article: LinkedIn (max 1,200 characters, no hashtags beyond two, professional), X (max 260 characters), Instagram caption (max 300 characters, up to 5 hashtags at the end), and a WhatsApp Channel message (max 200 characters). No emojis except at most one on Instagram. Do not invent engagement, quotes or figures. Plain text with labels.\n\n${c.text}`,
  fact_check_questions: (c) => `Act as a sceptical fact-checker. List every factual claim in the article that an editor must verify before publication, each with: the claim, where in the text it appears, what kind of source would settle it, and a risk level (high if about health, law, money or a named organisation). Then list any statement that could be read as advertising for a company owned by the publisher and suggest neutral rewording. Plain text.\n\n${c.text}`,
  research_brief: (c) => `Prepare a research brief on the topic below for a journalist. Give: what is established (with the kind of source that establishes it), what is contested, recent developments to check (say "check for updates since your knowledge date"), relevant regulators or standards bodies in Qatar/GCC and internationally, and 8 questions an article should answer. Do NOT fabricate statistics, URLs or named studies; where a figure is needed say what to search for. Plain text.\n\n${c.text}`,
};

interface Ctx {
  text: string;
  sourceLocale?: 'en' | 'ar';
  targetLocale?: 'en' | 'ar';
}

export function aiConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

export async function runAiTask(task: AiTask, ctx: Ctx): Promise<{ text: string; model: string }> {
  if (!aiConfigured()) throw new Error('ANTHROPIC_API_KEY is not configured');
  const client = new Anthropic();
  const fast = task === 'headlines' || task === 'caption' || task === 'seo' || task === 'newsletter_blurb';
  const model = (fast ? process.env.AI_MODEL_FAST : process.env.AI_MODEL_DEFAULT) ?? 'claude-sonnet-5-5';
  const message = await client.messages.create({
    model,
    max_tokens: task === 'translate' ? 8000 : 2000,
    system: `You are an editorial assistant at a technology and business publication in Doha. ${STYLE}`,
    messages: [{ role: 'user', content: PROMPTS[task](ctx).slice(0, 60_000) }],
  });
  const text = message.content
    .filter((b): b is Anthropic.TextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim();
  return { text, model };
}
