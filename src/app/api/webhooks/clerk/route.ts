// src/app/api/webhooks/clerk/route.ts
// Syncs Clerk user events to our database.
// Events: user.created, user.updated, user.deleted

import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { Webhook } from 'svix'
import { prisma } from '@/lib/database/prisma'
import { logger } from '@/lib/logger'

interface ClerkUserEvent {
  type: 'user.created' | 'user.updated' | 'user.deleted'
  data: {
    id: string
    email_addresses: Array<{ email_address: string; id: string }>
    first_name: string | null
    last_name: string | null
    image_url: string | null
    primary_email_address_id: string | null
  }
}

export async function POST(req: Request) {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET
  if (!webhookSecret) {
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  const headerPayload = await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return NextResponse.json({ error: 'Missing svix headers' }, { status: 400 })
  }

  const body = await req.text()
  const wh = new Webhook(webhookSecret)

  let event: ClerkUserEvent
  try {
    event = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as ClerkUserEvent
  } catch (err) {
    logger.error('Clerk webhook verification failed', { error: err })
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const { type, data } = event

  const primaryEmail = data.email_addresses.find(
    (e) => e.id === data.primary_email_address_id,
  )?.email_address ?? data.email_addresses[0]?.email_address

  if (!primaryEmail) {
    return NextResponse.json({ error: 'No email found' }, { status: 400 })
  }

  const name = [data.first_name, data.last_name].filter(Boolean).join(' ') || null

  try {
    if (type === 'user.created') {
      await prisma.user.create({
        data: {
          clerkId: data.id,
          email: primaryEmail,
          name,
          avatar: data.image_url,
          subscription: {
            create: { plan: 'FREE', status: 'ACTIVE' },
          },
        },
      })
      logger.info('User created via Clerk webhook', { clerkId: data.id })
    }

    if (type === 'user.updated') {
      await prisma.user.update({
        where: { clerkId: data.id },
        data: { email: primaryEmail, name, avatar: data.image_url },
      })
      logger.info('User updated via Clerk webhook', { clerkId: data.id })
    }

    if (type === 'user.deleted') {
      await prisma.user.delete({ where: { clerkId: data.id } })
      logger.info('User deleted via Clerk webhook', { clerkId: data.id })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logger.error('Clerk webhook DB operation failed', { error, type })
    return NextResponse.json({ error: 'Database error' }, { status: 500 })
  }
}
