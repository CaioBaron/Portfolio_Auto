import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const bodySchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("E-mail inválido"),
  message: z.string().min(1, "Mensagem é obrigatória"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validationResult = bodySchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Dados inválidos enviados na requisição.",
          errors: validationResult.error.format(),
        },
        { status: 400 }
      );
    }

    const { name, email, message } = validationResult.data;

    const smtpEmail = process.env.SMTP_EMAIL;
    const rawPassword = process.env.SMTP_PASSWORD || "";
    const smtpPassword = rawPassword.replace(/\s+/g, "");
    const smtpDestination = process.env.SMTP_DESTINATION || smtpEmail;
    const smtpPort = Number(process.env.SMTP_PORT || 465);

    const ticketId = `PORT-${Date.now().toString().slice(-8).toUpperCase()}`;

    if (!smtpEmail || !smtpPassword) {
      console.warn(
        `[Ticket #${ticketId}] CREDENCIAIS SMTP NÃO CONFIGURADAS no .env! Executando em Modo Simulação.`
      );
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return NextResponse.json(
        {
          success: true,
          message: `Mensagem simulada com êxito! Ticket #${ticketId}. Configure SMTP_EMAIL e SMTP_PASSWORD no .env para envio real.`,
          ticket_id: ticketId,
        },
        { status: 200 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpEmail,
        pass: smtpPassword,
      },
    });

    const htmlBody = `
      <!DOCTYPE html>
      <html>
        <body style="font-family: 'Inter', Arial, sans-serif; background-color: #09090b; color: #f8fafc; padding: 30px; margin: 0;">
          <div style="max-width: 600px; margin: auto; background-color: #18181b; padding: 30px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
            <h2 style="color: #00f2fe; margin-top: 0; font-size: 22px;">📬 Novo Contato - Portfólio Caio Baron</h2>
            <p style="color: #94a3b8; font-size: 13px;">Ticket de Referência: <strong style="color: #00f5a0;">#${ticketId}</strong></p>
            <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 20px 0;" />
            
            <p style="font-size: 15px; color: #e2e8f0;">Nome: <strong style="color: #fff;">${name}</strong></p>
            <p style="font-size: 15px; color: #e2e8f0;">E-mail: <a href="mailto:${email}" style="color: #00f2fe; text-decoration: none;">${email}</a></p>
            
            <p style="font-size: 14px; color: #cbd5e1; margin-top: 20px;">Mensagem enviada:</p>
            <div style="background-color: #020617; padding: 18px; border-radius: 10px; border-left: 4px solid #00f2fe; color: #e2e8f0; line-height: 1.6; margin: 12px 0;">
              ${message.replace(/\n/g, "<br>")}
            </div>
            
            <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 25px 0;" />
            <p style="font-size: 11px; color: #64748b; text-align: center; margin-bottom: 0;">
              Disparado nativamente via Next.js API Routes & Nodemailer (Tema Midnight).
            </p>
          </div>
        </body>
      </html>
    `;

    const mailOptions: nodemailer.SendMailOptions = {
      from: `"Portfólio Caio Baron" <${smtpEmail}>`,
      to: smtpDestination,
      replyTo: email,
      subject: `🚀 [Portfólio Contato #${ticketId}] ${name}`,
      html: htmlBody,
    };

    if (email !== smtpDestination) {
      mailOptions.cc = email;
    }

    await transporter.sendMail(mailOptions);
    console.log(
      `[Ticket #${ticketId}] E-mail REAL disparado com sucesso via Nodemailer para: ${smtpDestination}`
    );

    return NextResponse.json(
      {
        success: true,
        message:
          "Sua mensagem foi processada e enviada com sucesso ao meu e-mail!",
        ticket_id: ticketId,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[NextAPI] Erro ao disparar e-mail via Nodemailer:", error);

    let errorMessage = "Falha ao enviar mensagem via provedor SMTP.";
    if (
      error?.responseCode === 535 ||
      (error?.message && error.message.includes("535"))
    ) {
      errorMessage =
        "Erro de Autenticação no Gmail (535): Verifique se a Verificação em 2 Etapas está ativa e se a Senha de App no .env está correta.";
    }

    return NextResponse.json(
      {
        success: false,
        message: errorMessage,
      },
      { status: 502 }
    );
  }
}
