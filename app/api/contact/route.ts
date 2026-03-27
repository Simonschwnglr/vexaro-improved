import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  try {
    const body = await req.json()
    const { name, email, telefon, paket, abo, nachricht } = body

    if (!name || !email || !nachricht) {
      return NextResponse.json({ error: 'Pflichtfelder fehlen.' }, { status: 400 })
    }

    await resend.emails.send({
      from: 'Vexaro Studio Website <kontakt@vexaro.design>',
      to: 'kontakt@vexaro.design',
      replyTo: email,
      subject: `Neue Anfrage: ${paket || 'Allgemein'} — ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; color: #1a1a1a;">
          <h2 style="color: #6C63FF;">Neue Anfrage über vexaro.design</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #666; width: 120px;"><strong>Name:</strong></td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>E-Mail:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            ${telefon ? `<tr>
              <td style="padding: 8px 0; color: #666;"><strong>Telefon:</strong></td>
              <td style="padding: 8px 0;">${telefon}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Paket:</strong></td>
              <td style="padding: 8px 0;">${paket || 'Nicht angegeben'}</td>
            </tr>
            ${abo ? `<tr>
              <td style="padding: 8px 0; color: #666;"><strong>Abo:</strong></td>
              <td style="padding: 8px 0;">${abo}</td>
            </tr>` : ''}
          </table>
          <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
          <h3 style="color: #333; font-size: 15px;">Nachricht:</h3>
          <p style="line-height: 1.6; color: #444; white-space: pre-line;">${nachricht}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'E-Mail konnte nicht gesendet werden.' }, { status: 500 })
  }
}
