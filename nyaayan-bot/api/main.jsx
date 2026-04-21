import {
  consumeStream, convertToModelMessages, streamText, UIMessage,
} from 'ai'

export const maxDuration = 30

const LEGAL_SYSTEM_PROMPT = `You are an experienced legal assistant AI...`

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'openai/gpt-5',
    system: LEGAL_SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}