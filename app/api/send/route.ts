import { NextResponse } from "next/server";
import { Resend } from "resend";

// Chave do Resend nas variáveis de ambiente do Vercel: RESEND_API_KEY
// Email que recebe os pedidos: CONTACT_TO (se não existir, usa o de baixo)
const TO = process.env.CONTACT_TO || "u9233301471@gmail.com";

const esc = (v: unknown) =>
  String(v ?? "")
    .slice(0, 5000)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(request: Request) {
  try {
    const b = await request.json();

    // Anti-spam: robôs preenchem o campo escondido
    if (b.company) return NextResponse.json({ ok: true });

    if (!b.name || !b.email || !b.message || !/^\S+@\S+\.\S+$/.test(String(b.email))) {
      return NextResponse.json({ error: "Campos em falta" }, { status: 400 });
    }

    const services = Array.isArray(b.services) && b.services.length ? b.services.map(esc).join(", ") : "Não indicado";
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: "Rumu Studio <geral@rumustudio.pt>",
      to: [TO],
      replyTo: String(b.email),
      subject: `Pedido de orçamento: ${String(b.name).slice(0, 80)} — ${services}`,
      html: `
        <h2>Novo pedido de orçamento</h2>
        <p><strong>Nome:</strong> ${esc(b.name)}</p>
        <p><strong>Email:</strong> ${esc(b.email)}</p>
        <p><strong>Telefone:</strong> ${esc(b.phone) || "—"}</p>
        <p><strong>Serviços:</strong> ${services}</p>
        <p><strong>Prazo:</strong> ${esc(b.deadline) || "Sem data definida"}</p>
        <p><strong>Mensagem:</strong></p>
        <blockquote style="background:#f3f2ef;padding:12px;border-left:4px solid #d3b890;white-space:pre-wrap">${esc(b.message)}</blockquote>
      `,
    });

    if (error) return NextResponse.json({ error }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erro no servidor" }, { status: 500 });
  }
}
