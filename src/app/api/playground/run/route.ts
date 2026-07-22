// src/app/api/playground/run/route.ts
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/database/prisma'
import { getGeminiClient } from '@/lib/ai/clients/gemini.client'
import { toApiError } from '@/lib/errors'
import { z } from 'zod'

const InputSchema = z.object({
  systemPrompt: z.string().max(2000),
  userPrompt: z.string().min(1).max(4000),
  temperature: z.number().min(0).max(1).default(0.7),
})

export const maxDuration = 60

export async function POST(req: Request) {
  try {
    const { userId: clerkId } = await auth()
    if (!clerkId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = await prisma.user.findUnique({ where: { clerkId }, include: { subscription: true } })
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    // Only Pro users get playground
    if (user.subscription?.plan !== 'PRO' && user.subscription?.plan !== 'ENTERPRISE') {
      return NextResponse.json({ error: 'Playground requires Pro plan' }, { status: 403 })
    }

    const body = InputSchema.parse(await req.json())
    const gemini = getGeminiClient()

    const stream = gemini.generateStream(body.userPrompt, {
      systemInstruction: body.systemPrompt,
      config: { temperature: body.temperature },
    })

    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.isDone) break
            controller.enqueue(encoder.encode(chunk.text))
          }
          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })

    return new Response(readable, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  } catch (error) {
    const apiError = toApiError(error)
    return NextResponse.json({ error: apiError.message }, { status: apiError.statusCode })
  }
}
