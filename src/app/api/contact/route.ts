import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { putRecord } from '@/lib/cloudinary'
import { ContactMessage } from '@/types'
import nodemailer from 'nodemailer'

const FOLDER = 'portfolio-data/contact'

export async function POST(req: NextRequest) {
  const { name, email, subject, message } = await req.json()

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 })
  }

  // Save to Cloudinary (raw JSON record, folder: portfolio-data/contact)
  let dbError: unknown = null
  try {
    const record: ContactMessage = {
      id: randomUUID(),
      name,
      email,
      subject: subject || null,
      message,
      created_at: new Date().toISOString(),
    }
    await putRecord(FOLDER, record)
  } catch (err) {
    dbError = err
    console.error('Cloudinary save error:', err)
    // Don't fail entirely — still try to send email
  }

  // Send email via Gmail app password
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'qamarfix19@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: `"Qamar Portfolio" <${process.env.GMAIL_USER || 'qamarfix19@gmail.com'}>`,
      to: 'qamarfix19@gmail.com',
      replyTo: email,
      subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] New message from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0f0f0f; color: #fff; border-radius: 16px; overflow: hidden;">
          <div style="background: #c8ff00; padding: 24px; text-align: center;">
            <h1 style="margin: 0; color: #000; font-size: 20px;">New Contact Message</h1>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #888; font-size: 13px; width: 80px;">From</td><td style="padding: 8px 0; color: #fff; font-size: 14px;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #888; font-size: 13px;">Email</td><td style="padding: 8px 0; color: #c8ff00; font-size: 14px;">${email}</td></tr>
              ${subject ? `<tr><td style="padding: 8px 0; color: #888; font-size: 13px;">Subject</td><td style="padding: 8px 0; color: #fff; font-size: 14px;">${subject}</td></tr>` : ''}
            </table>
            <div style="margin-top: 24px; padding: 20px; background: #1a1a1a; border-radius: 12px; border-left: 3px solid #c8ff00;">
              <p style="margin: 0; color: #ccc; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="margin-top: 20px; color: #555; font-size: 12px;">Sent from Qamar Portfolio contact form</p>
          </div>
        </div>
      `,
    })
  } catch (emailError) {
    console.error('Email error:', emailError)
    // If email fails but DB save worked, still return success
    if (dbError) {
      return NextResponse.json({ error: 'Failed to save message. Check server config.' }, { status: 500 })
    }
  }

  return NextResponse.json({ success: true })
}
