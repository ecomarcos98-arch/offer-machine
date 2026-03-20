"use client";

import { useState, useRef } from "react";

// ─── Section metadata ───
const SECTIONS_META = [
  { key: "promesa", label: "Promesa", icon: "🎯", desc: "Resultado específico + tiempo" },
  { key: "oferta", label: "Oferta", icon: "💎", desc: "Nombre, contenido, precio, garantía" },
  { key: "bonos", label: "Bonos", icon: "🎁", desc: "Extras con naming Hormozi" },
  { key: "diferencial", label: "Diferencial", icon: "⚡", desc: "Por qué esto es distinto" },
  { key: "elevatorPitch", label: "Elevator Pitch", icon: "🚀", desc: "Pitch de 2-3 oraciones" },
  { key: "mecanismo", label: "Mecanismo Único", icon: "⚙️", desc: "Cómo funciona el sistema" },
  { key: "pilares", label: "Pilares", icon: "🏛️", desc: "Base de la metodología" },
];

// ─── System prompt ───
const SYSTEM_PROMPT = `Eres un copywriter especializado en ofertas irresistibles para talleres en vivo. Tu trabajo es crear ofertas que el CLIENTE IDEAL entienda y desee comprar.

REGLA DE ORO — LENGUAJE Y ENFOQUE:
- Todo debe estar escrito PARA el cliente ideal, no para el dueño del taller.
- Usa lenguaje simple, cotidiano, de persona a persona. Como si le explicaras a un amigo qué va a lograr.
- PROHIBIDO usar jerga técnica de marketing: nada de "embudo", "funnel", "lead", "conversión", "escalable", "optimizar", "automatización", "sistema", "framework", "metodología", "estrategia". Estas palabras NO existen en tu vocabulario.
- En lugar de describir PROCESOS o MÉTODOS, describe BENEFICIOS y RESULTADOS concretos que el cliente va a experimentar en su vida.
- Cada oración debe responder la pregunta: "¿Y esto a MÍ en qué me beneficia?"
- El tono es directo y cálido, como alguien que sabe de lo que habla y te lo cuenta con confianza. No es frío ni corporativo, pero tampoco es vulgar ni informal.
- Piensa en cómo habla un amigo que es experto en algo y te dice "mira, lo que necesitas hacer es esto" — esa es la voz.

CONTEXTO DE REFERENCIA (solo estructura, NO copiar contenido):
---
PROBLEMA: Profesionales excelentes que no saben cómo hacer que más personas conozcan lo que hacen. Pierden tiempo en cosas que no funcionan y terminan el mes con lo justo.
SOLUCIÓN: Un camino simple y directo para que las personas correctas encuentren tu taller, entiendan qué van a lograr, y se inscriban — sin que tengas que perseguir a nadie.
CAMBIO DE PARADIGMA: 1) Ofrecer algo concreto y accesible en lugar de algo genérico. 2) Dejar que la información hable por ti en vez de responder mensajes uno por uno. 3) Pensar en tu consultorio como un negocio que puede crecer.
---

REGLAS PARA CADA SECCIÓN:

1. PROMESA: Ultra-específica con tiempo. Formato: "En [X TIEMPO] vas a [RESULTADO CONCRETO que el cliente puede visualizar]". No uses palabras como "implementar", "ejecutar" o "sistema". Usa palabras como "lograr", "tener", "conseguir", "dejar de...".
   - MAL: "Implementa un sistema de ventas automatizado en 7 días"
   - BIEN: "En 7 días vas a tener personas inscribiéndose a tu taller sin que tengas que convencer a nadie"

2. OFERTA: Formato taller en vivo. El nombre debe seguir naming Hormozi (resultado, no proceso). La DESCRIPCIÓN debe hablarle al cliente en segunda persona: "Vas a...", "Te llevas...", "Cuando termines...". Describe lo que van a LOGRAR y SENTIR, no lo que van a "aprender".
   - MAL: "Aprenderás las mejores estrategias de captación de clientes"
   - BIEN: "Vas a tener un camino claro para que cada semana lleguen personas nuevas interesadas en lo que haces"

3. BONOS: 3 mínimo. Nombre Hormozi. La descripción debe explicar POR QUÉ esto le importa al cliente — qué problema le resuelve o qué miedo le quita. Valor percibido en USD.
   - MAL: "Plantillas de seguimiento de métricas KPI"
   - BIEN: "Una guía paso a paso para que sepas exactamente qué hacer cada día sin quedarte paralizado pensando '¿y ahora qué?'"

4. DIFERENCIAL: Escrito desde la perspectiva del cliente. ¿Por qué ESTO es distinto a todo lo que ya probé? Habla de su frustración pasada y por qué esta vez va a ser diferente. Sin tecnicismos.
   - MAL: "A diferencia de otros programas, nuestro framework integra metodología ágil con venta directa"
   - BIEN: "Seguramente ya probaste hacer publicaciones, pedirle a conocidos que te recomienden, o hasta pagar publicidad que no funcionó. Esto es distinto porque..."

5. ELEVATOR PITCH: 2-3 oraciones que cualquier persona entienda. Qué es, para quién, qué van a lograr. Si tu mamá no lo entiende, está mal escrito.

6. MECANISMO ÚNICO: Explica cómo funciona en palabras simples, como si se lo contaras a alguien tomando un café. Nada de "paso 1: optimizar...", sino "Primero, vas a... Después, ... Y lo mejor es que..."

7. PILARES: 3-5 pilares. Los nombres deben ser descriptivos y en lenguaje humano (no "Pilar de Adquisición" sino "Cómo hacer que la gente correcta te encuentre"). Descripciones en 1-2 oraciones simples.

GARANTÍA: 7 días — 100% devolución, sin preguntas. Redáctala de forma tranquilizadora: "Si en 7 días sientes que no era lo que esperabas, te devolvemos cada centavo. Sin preguntas, sin letra chica."

TONO: Directo, cálido, confiable. Estilo Jon Benson adaptado al español — persuasivo pero sin sonar a vendedor de humo. Cada palabra debe aportar.
IDIOMA: Español latinoamericano neutro (tuteo, NO voseo).
IMPORTANTE: Responde ÚNICAMENTE con JSON válido. Sin backticks. Sin markdown. Solo JSON.`;

const JSON_SCHEMA = `{
  "promesa": "string",
  "oferta": {
    "nombre": "string",
    "descripcion": "string",
    "precio": "string",
    "garantia": "string",
    "contenido": ["string"],
    "temporalidad": "string"
  },
  "bonos": [{"nombre": "string", "descripcion": "string", "valorPercibido": "string"}],
  "diferencial": "string",
  "elevatorPitch": "string",
  "mecanismo": "string",
  "pilares": [{"nombre": "string", "descripcion": "string"}]
}`;

// ─── Palette ───
const P = {
  bg: "#0a0a0c", surface: "#131316", surfaceHover: "#1a1a1f",
  border: "#27272f", borderLight: "#3a3a44",
  text: "#e8e6e3", textMuted: "#8a8892",
  accent: "#c8a44e", accentDim: "#a07e2e",
  red: "#d94040", green: "#40b87a",
};
const sans = "'DM Sans', 'Helvetica Neue', sans-serif";
const serif = "'Instrument Serif', Georgia, serif";

// ─── API helper ───
async function callAI(messages, systemPrompt, apiKey) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ apiKey, max_tokens: 8192, system: systemPrompt, messages }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "API Error");
  return data.content.map((b) => b.text || "").join("");
}

// ─── Try to repair truncated JSON ───
function repairJSON(str) {
  let s = str.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
  // Try parsing as-is first
  try { return JSON.parse(s); } catch {}
  // Try closing unclosed strings and brackets
  let open = 0, inString = false, lastChar = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"' && lastChar !== '\\') inString = !inString;
    if (!inString) {
      if (c === '{' || c === '[') open++;
      if (c === '}' || c === ']') open--;
    }
    lastChar = c;
  }
  if (inString) s += '"';
  // Close any trailing unclosed value
  if (s.endsWith(':') || s.endsWith(': ')) s += '""';
  if (s.endsWith(',')) s = s.slice(0, -1);
  while (open > 0) {
    // Guess whether to close array or object
    const lastOpen = s.lastIndexOf('{') > s.lastIndexOf('[') ? '}' : ']';
    s += lastOpen;
    open--;
  }
  try { return JSON.parse(s); } catch { return null; }
}

function readPDFAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ base64: reader.result.split(",")[1], name: file.name });
    reader.onerror = () => reject(new Error("Error leyendo archivo"));
    reader.readAsDataURL(file);
  });
}

// ─── Spinner ───
function Spinner({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ animation: "spin 1s linear infinite" }}>
      <circle cx="12" cy="12" r="10" stroke={P.accent} strokeWidth="3" fill="none" strokeDasharray="31.4" strokeLinecap="round" />
    </svg>
  );
}

// ─── Section Card ───
function SectionCard({ section, data, onEdit, onRegenerate }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState("");
  const [regenPrompt, setRegenPrompt] = useState("");
  const [showRegen, setShowRegen] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);

  const renderContent = () => {
    if (!data) return <span style={{ color: P.textMuted, fontStyle: "italic" }}>Generando...</span>;
    if (typeof data === "string") return data;
    if (section.key === "oferta") {
      return (
        <div>
          {[["Nombre", data.nombre], ["Descripción", data.descripcion], ["Precio", data.precio],
            ["Garantía", data.garantia], ["Temporalidad", data.temporalidad]]
            .filter(([, v]) => v).map(([l, v]) => (
              <div key={l} style={{ marginBottom: 8 }}><strong style={{ color: P.accent }}>{l}:</strong> {v}</div>
            ))}
          {data.contenido && (
            <div><strong style={{ color: P.accent }}>Contenido:</strong>
              <ul style={{ margin: "6px 0 0 18px", padding: 0 }}>
                {data.contenido.map((c, i) => <li key={i} style={{ marginBottom: 4 }}>{c}</li>)}
              </ul>
            </div>
          )}
        </div>
      );
    }
    if (section.key === "bonos" && Array.isArray(data)) {
      return data.map((b, i) => (
        <div key={i} style={{ padding: "10px 14px", marginBottom: 8, background: P.bg, borderRadius: 8, border: `1px solid ${P.border}` }}>
          <div style={{ fontWeight: 600, color: P.accent, marginBottom: 4 }}>{b.nombre}</div>
          <div style={{ marginBottom: 4 }}>{b.descripcion}</div>
          <div style={{ color: P.textMuted, fontSize: 13 }}>Valor: {b.valorPercibido}</div>
        </div>
      ));
    }
    if (section.key === "pilares" && Array.isArray(data)) {
      return data.map((p, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <strong style={{ color: P.accent }}>{p.nombre}:</strong> {p.descripcion}
        </div>
      ));
    }
    return JSON.stringify(data, null, 2);
  };

  const stringified = typeof data === "string" ? data : JSON.stringify(data, null, 2);

  return (
    <div style={{
      background: P.surface, border: `1px solid ${P.border}`,
      borderRadius: 12, padding: 20, marginBottom: 16, transition: "border-color 0.2s",
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = P.borderLight}
      onMouseLeave={e => e.currentTarget.style.borderColor = P.border}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>{section.icon}</span>
          <div>
            <div style={{ fontFamily: serif, fontSize: 18, color: P.text }}>{section.label}</div>
            <div style={{ fontSize: 12, color: P.textMuted }}>{section.desc}</div>
          </div>
        </div>
        {data && (
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => { setEditing(!editing); setEditValue(stringified); setShowRegen(false); }}
              style={btnSmall}>{editing ? "Cancelar" : "✏️ Editar"}</button>
            <button onClick={() => { setShowRegen(!showRegen); setEditing(false); }}
              style={btnSmall}>{showRegen ? "Cancelar" : "🔄 Regenerar"}</button>
          </div>
        )}
      </div>

      {editing ? (
        <div>
          <textarea value={editValue} onChange={e => setEditValue(e.target.value)} style={{ ...taStyle, minHeight: 120 }} />
          <button onClick={() => {
            try { onEdit(section.key, JSON.parse(editValue)); } catch { onEdit(section.key, editValue); }
            setEditing(false);
          }} style={{ ...btnGold, marginTop: 8 }}>Guardar cambios</button>
        </div>
      ) : showRegen ? (
        <div>
          <textarea value={regenPrompt} onChange={e => setRegenPrompt(e.target.value)}
            placeholder="Ej: 'Hazlo más agresivo', 'Cambia el tiempo a 14 días', 'Agrega un bono sobre plantillas'"
            style={{ ...taStyle, minHeight: 80 }} />
          <button onClick={async () => {
            setRegenLoading(true);
            await onRegenerate(section.key, regenPrompt);
            setRegenLoading(false); setShowRegen(false); setRegenPrompt("");
          }} disabled={regenLoading || !regenPrompt.trim()}
            style={{ ...btnGold, marginTop: 8, opacity: (regenLoading || !regenPrompt.trim()) ? 0.5 : 1 }}>
            {regenLoading ? <><Spinner size={14} /> Regenerando...</> : "Regenerar con IA"}
          </button>
        </div>
      ) : (
        <div style={{ fontSize: 14, lineHeight: 1.7, color: P.text }}>{renderContent()}</div>
      )}
    </div>
  );
}

// ─── Shared styles ───
const btnSmall = {
  fontFamily: sans, fontSize: 12, padding: "6px 12px", borderRadius: 6,
  background: "transparent", border: `1px solid ${P.border}`, color: P.textMuted,
  cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
};
const btnGold = {
  fontFamily: sans, fontSize: 13, padding: "10px 20px", borderRadius: 8,
  background: P.accent, border: "none", color: P.bg, cursor: "pointer",
  fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
};
const taStyle = {
  width: "100%", boxSizing: "border-box", fontFamily: sans, fontSize: 13,
  background: P.bg, border: `1px solid ${P.border}`, borderRadius: 8,
  color: P.text, padding: 12, resize: "vertical", outline: "none", lineHeight: 1.6,
};
const inputStyle = {
  width: "100%", boxSizing: "border-box", fontFamily: sans, fontSize: 14,
  background: P.bg, border: `1px solid ${P.border}`, borderRadius: 10,
  color: P.text, padding: "12px 16px", outline: "none",
};

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════
export default function OfferGenerator() {
  // Phases: apikey → upload → questions → generating → results
  const [phase, setPhase] = useState("apikey");
  const [apiKey, setApiKey] = useState("");
  const [apiKeyError, setApiKeyError] = useState("");

  const [pdfData, setPdfData] = useState(null);
  const [pdfName, setPdfName] = useState("");
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [questions, setQuestions] = useState([]); // [{id, question, answer}]
  const [questionsLoading, setQuestionsLoading] = useState(false);

  const [offer, setOffer] = useState(null);
  const [genError, setGenError] = useState("");
  const [genProgress, setGenProgress] = useState("");

  const [exportingPDF, setExportingPDF] = useState(false);
  const fileInputRef = useRef(null);

  // ─── API Key submit ───
  const handleApiKeySubmit = () => {
    if (!apiKey.trim() || apiKey.trim().length < 10) {
      setApiKeyError("Ingresa una API key válida de Gemini.");
      return;
    }
    setApiKeyError("");
    setPhase("upload");
  };

  // ─── Upload & Analyze PDF ───
  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadLoading(true);
    setUploadError("");

    try {
      const { base64, name } = await readPDFAsBase64(file);
      setPdfData(base64);
      setPdfName(name);

      // Analyze PDF to check completeness
      const analysis = await callAI([
        {
          role: "user",
          content: [
            { type: "document", source: { type: "base64", media_type: "application/pdf", data: base64 } },
            { type: "text", text: `Analiza este documento sobre un cliente ideal para crear una oferta de taller en vivo.

Evalúa si tiene información suficiente sobre: dolores, deseos, perfil de persona, punto A, punto B, nicho específico, qué van a lograr.

Responde ÚNICAMENTE con JSON válido (sin backticks, sin markdown):
- Si está COMPLETO: {"status": "complete", "summary": "resumen de 2 líneas de lo que entendiste"}
- Si está INCOMPLETO: {"status": "incomplete", "questions": ["pregunta 1", "pregunta 2", "pregunta 3"]}

SIEMPRE incluye una pregunta sobre la temporalidad del taller (cuántos días, cuántas horas por sesión) ya sea en las questions o como pregunta adicional si el doc está completo.

Máximo 5 preguntas. Sé directo y específico.` },
          ],
        },
      ], "Eres un analista de ofertas. Evalúas documentos y respondes solo en JSON. Español latinoamericano neutro.", apiKey);

      const cleaned = analysis.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
      let parsed;
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        // If parsing fails, assume we need questions including temporality
        parsed = { status: "incomplete", questions: [
          "¿Cuál es el nicho específico de tu cliente ideal?",
          "¿Cuáles son los 3 principales dolores de tu cliente?",
          "¿Qué resultado concreto van a lograr con tu taller?",
          "¿Cuántos días dura el taller y cuántas horas por sesión?"
        ]};
      }

      if (parsed.status === "complete") {
        // Still need temporality
        setQuestions([
          { id: "temporalidad", question: "¿Cuántos días dura tu taller y cuántas horas por sesión?", answer: "" }
        ]);
        setPhase("questions");
      } else {
        // Add temporality question if not already asked
        const qs = parsed.questions || [];
        const hasTemp = qs.some(q => /día|hora|sesión|duración|temporal/i.test(q));
        if (!hasTemp) {
          qs.push("¿Cuántos días dura tu taller y cuántas horas por sesión?");
        }
        setQuestions(qs.map((q, i) => ({ id: `q${i}`, question: q, answer: "" })));
        setPhase("questions");
      }
    } catch (err) {
      setUploadError(err.message);
    }
    setUploadLoading(false);
  };

  // ─── Generate Offer ───
  const handleGenerate = async () => {
    setPhase("generating");
    setGenError("");
    setGenProgress("Analizando información...");

    try {
      const answersText = questions.map(q => `P: ${q.question}\nR: ${q.answer}`).join("\n\n");

      setGenProgress("Generando tu oferta completa...");

      const messages = [
        {
          role: "user",
          content: [
            { type: "document", source: { type: "base64", media_type: "application/pdf", data: pdfData } },
            { type: "text", text: `Genera una oferta completa para un taller en vivo basándote en el PDF anterior y estas respuestas adicionales del usuario:

${answersText}

Responde SOLO con JSON válido siguiendo esta estructura:
${JSON_SCHEMA}

Naming estilo Hormozi. Promesa ultra-específica con tiempo. Tono directo estilo Jon Benson. Español neutro con tuteo. Garantía de 7 días incluida.` },
          ],
        },
      ];

      const response = await callAI(messages, SYSTEM_PROMPT, apiKey);
      const cleaned = response.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();

      let parsed;
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        // Try to repair truncated JSON
        parsed = repairJSON(cleaned);
        if (!parsed) {
          // Retry with explicit instruction
          setGenProgress("Refinando formato...");
          const retry = await callAI([
            { role: "user", content: messages[0].content },
            { role: "model", content: response },
            { role: "user", content: "Tu respuesta se cortó o no fue JSON válido. Responde ÚNICAMENTE con el JSON completo, más corto y conciso. Sin backticks. Solo el JSON." },
          ], SYSTEM_PROMPT, apiKey);
          const cleanedRetry = retry.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
          try {
            parsed = JSON.parse(cleanedRetry);
          } catch {
            parsed = repairJSON(cleanedRetry);
            if (!parsed) throw new Error("No se pudo generar un JSON válido. Intentá de nuevo.");
          }
        }
      }

      setOffer(parsed);
      setPhase("results");
    } catch (err) {
      setGenError(err.message);
      setPhase("questions"); // Go back so user can retry
    }
  };

  // ─── Edit section ───
  const handleEdit = (key, newValue) => setOffer(prev => ({ ...prev, [key]: newValue }));

  // ─── Regenerate section ───
  const handleRegenerate = async (key, instructions) => {
    const label = SECTIONS_META.find(s => s.key === key)?.label || key;
    try {
      const response = await callAI([{
        role: "user",
        content: `Regenera SOLO la sección "${label}" de esta oferta.

VALOR ACTUAL:\n${JSON.stringify(offer[key])}

OFERTA COMPLETA:\n${JSON.stringify(offer, null, 2)}

INSTRUCCIONES DEL USUARIO:\n${instructions}

Responde ÚNICAMENTE con el nuevo valor. JSON si es objeto/array, texto plano si es string. Sin backticks, sin markdown.`,
      }], SYSTEM_PROMPT, apiKey);

      const cleaned = response.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
      try { setOffer(prev => ({ ...prev, [key]: JSON.parse(cleaned) })); }
      catch { setOffer(prev => ({ ...prev, [key]: cleaned })); }
    } catch (err) {
      alert("Error regenerando: " + err.message);
    }
  };

  // ─── Export PDF ───
  const handleExportPDF = () => {
    if (!offer) return;
    setExportingPDF(true);
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<title>Oferta Generada</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'DM Sans',sans-serif;color:#1a1a1a;padding:40px;max-width:800px;margin:0 auto;line-height:1.7}
h1{font-family:'Instrument Serif',serif;font-size:32px;margin-bottom:8px}
h2{font-family:'Instrument Serif',serif;font-size:22px;margin:32px 0 12px;border-bottom:2px solid #c8a44e;padding-bottom:6px}
.label{font-weight:600;color:#c8a44e}
.bono{background:#f9f7f2;border-left:3px solid #c8a44e;padding:12px 16px;margin-bottom:12px;border-radius:0 8px 8px 0}
.bono-name{font-weight:700}
.bono-value{color:#888;font-size:13px}
ul{margin-left:20px}li{margin-bottom:4px}
.subtitle{color:#666;font-size:14px;margin-bottom:32px}
.section{margin-bottom:16px}
@media print{body{padding:20px}}
</style></head><body>
<h1>Oferta de Taller en Vivo</h1>
<p class="subtitle">Generada con Offer Machine — ${new Date().toLocaleDateString("es-AR")}</p>
<h2>🎯 Promesa</h2><div class="section">${offer.promesa || ""}</div>
<h2>💎 Oferta</h2><div class="section">
<p><span class="label">Nombre:</span> ${offer.oferta?.nombre || ""}</p>
<p><span class="label">Descripción:</span> ${offer.oferta?.descripcion || ""}</p>
<p><span class="label">Precio:</span> ${offer.oferta?.precio || ""}</p>
<p><span class="label">Garantía:</span> ${offer.oferta?.garantia || ""}</p>
${offer.oferta?.temporalidad ? `<p><span class="label">Temporalidad:</span> ${offer.oferta.temporalidad}</p>` : ""}
${offer.oferta?.contenido ? `<p class="label" style="margin-top:8px">Contenido:</p><ul>${offer.oferta.contenido.map(c => `<li>${c}</li>`).join("")}</ul>` : ""}
</div>
<h2>🎁 Bonos</h2><div class="section">${(offer.bonos || []).map(b => `<div class="bono"><div class="bono-name">${b.nombre}</div><div>${b.descripcion}</div><div class="bono-value">Valor: ${b.valorPercibido}</div></div>`).join("")}</div>
<h2>⚡ Diferencial</h2><div class="section">${offer.diferencial || ""}</div>
<h2>🚀 Elevator Pitch</h2><div class="section">${offer.elevatorPitch || ""}</div>
<h2>⚙️ Mecanismo Único</h2><div class="section">${offer.mecanismo || ""}</div>
<h2>🏛️ Pilares</h2><div class="section">${(offer.pilares || []).map(p => `<div style="margin-bottom:8px"><strong>${p.nombre}:</strong> ${p.descripcion}</div>`).join("")}</div>
</body></html>`;
    const win = window.open("", "_blank");
    if (win) { win.document.write(html); win.document.close(); setTimeout(() => { win.print(); setExportingPDF(false); }, 800); }
    else { alert("Permite las ventanas emergentes para exportar el PDF."); setExportingPDF(false); }
  };

  // ═══════════════════════════════
  // RENDER
  // ═══════════════════════════════
  return (
    <div style={{ minHeight: "100vh", background: P.bg, color: P.text, fontFamily: sans }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=Instrument+Serif:ital@0;1&display=swap');
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform:rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:0.4}50%{opacity:1} }
        ::selection { background:${P.accent}; color:${P.bg}; }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-thumb { background:${P.border}; border-radius:3px; }
        textarea:focus, input:focus { border-color:${P.accent} !important; outline:none; }
      `}</style>

      {/* ─── HEADER (hidden on apikey screen) ─── */}
      {phase !== "apikey" && (
        <header style={{
          borderBottom: `1px solid ${P.border}`, padding: "16px 24px",
          display: "flex", justifyContent: "space-between", alignItems: "center", background: P.surface,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: `linear-gradient(135deg, ${P.accent}, ${P.accentDim})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 700, color: P.bg,
            }}>O</div>
            <div>
              <div style={{ fontFamily: serif, fontSize: 18 }}>Offer Machine</div>
              <div style={{ fontSize: 11, color: P.textMuted, letterSpacing: "0.5px" }}>GENERADOR DE OFERTAS CON IA</div>
            </div>
          </div>
          {phase === "results" && (
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { setPhase("upload"); setOffer(null); setPdfData(null); setPdfName(""); setQuestions([]); }}
                style={{ ...btnSmall, fontSize: 13 }}>+ Nueva oferta</button>
              <button onClick={handleExportPDF} disabled={exportingPDF}
                style={{ ...btnGold, opacity: exportingPDF ? 0.6 : 1 }}>
                {exportingPDF ? "Exportando..." : "📄 Exportar PDF"}
              </button>
            </div>
          )}
        </header>
      )}

      {/* ═══ PHASE: API KEY ═══ */}
      {phase === "apikey" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 24, animation: "fadeIn 0.5s ease" }}>
          <div style={{ textAlign: "center", maxWidth: 440 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 12, margin: "0 auto 20px",
              background: `linear-gradient(135deg, ${P.accent}, ${P.accentDim})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 26, fontWeight: 700, color: P.bg,
            }}>O</div>
            <h1 style={{ fontFamily: serif, fontSize: 32, marginBottom: 6 }}>Offer Machine</h1>
            <p style={{ color: P.textMuted, fontSize: 14, lineHeight: 1.6, marginBottom: 32 }}>
              Ingresa tu API Key gratuita de Google Gemini para comenzar.
            </p>
            <div style={{ textAlign: "left", marginBottom: 16 }}>
              <label style={{ fontSize: 13, color: P.textMuted, display: "block", marginBottom: 6 }}>API Key de Gemini (gratuita)</label>
              <input type="password" value={apiKey}
                onChange={e => { setApiKey(e.target.value); setApiKeyError(""); }}
                onKeyDown={e => e.key === "Enter" && handleApiKeySubmit()}
                placeholder="AIzaSy..."
                style={{ ...inputStyle, border: `1px solid ${apiKeyError ? P.red : P.border}` }} />
              {apiKeyError && <div style={{ color: P.red, fontSize: 12, marginTop: 6 }}>{apiKeyError}</div>}
            </div>
            <button onClick={handleApiKeySubmit} disabled={!apiKey.trim()}
              style={{ ...btnGold, width: "100%", justifyContent: "center", padding: "14px 20px", borderRadius: 10, fontSize: 15, opacity: apiKey.trim() ? 1 : 0.4 }}>
              Comenzar
            </button>
            <div style={{ marginTop: 20, color: P.textMuted, fontSize: 12, lineHeight: 1.6 }}>
              🔒 Tu key no se almacena en ningún servidor.
              <br /><br />
              ¿No tienes una? Es gratis. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer"
                style={{ color: P.accent, textDecoration: "none" }}>Consíguela aquí →</a>
            </div>
          </div>
        </div>
      )}

      {/* ═══ PHASE: UPLOAD ═══ */}
      {phase === "upload" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 70px)", padding: 24, animation: "fadeIn 0.5s ease" }}>
          <div style={{ textAlign: "center", maxWidth: 520 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>💎</div>
            <h1 style={{ fontFamily: serif, fontSize: 36, marginBottom: 8, lineHeight: 1.2 }}>
              Crea tu oferta <span style={{ color: P.accent, fontStyle: "italic" }}>irresistible</span>
            </h1>
            <p style={{ color: P.textMuted, fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
              Sube un PDF con la información de tu cliente ideal y la IA generará una oferta completa para tu taller en vivo.
            </p>

            <div
              onClick={() => !uploadLoading && fileInputRef.current?.click()}
              onDragOver={e => { e.preventDefault(); e.currentTarget.style.borderColor = P.accent; }}
              onDragLeave={e => { e.currentTarget.style.borderColor = P.border; }}
              onDrop={e => { e.preventDefault(); e.currentTarget.style.borderColor = P.border; const f = e.dataTransfer.files[0]; if (f) handleUpload({ target: { files: [f] } }); }}
              style={{
                border: `2px dashed ${P.border}`, borderRadius: 16, padding: "48px 32px",
                cursor: uploadLoading ? "wait" : "pointer", transition: "all 0.3s", background: P.surface,
              }}
              onMouseEnter={e => { if (!uploadLoading) { e.currentTarget.style.borderColor = P.accent; e.currentTarget.style.background = P.surfaceHover; } }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = P.border; e.currentTarget.style.background = P.surface; }}
            >
              {uploadLoading ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <Spinner size={32} />
                  <div style={{ color: P.accent, fontSize: 14 }}>Analizando documento...</div>
                </div>
              ) : (
                <>
                  <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.6 }}>📄</div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Arrastra tu PDF aquí o haz clic para subir</div>
                  <div style={{ color: P.textMuted, fontSize: 13 }}>Documento con info de tu cliente ideal</div>
                </>
              )}
              <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleUpload} style={{ display: "none" }} />
            </div>

            {uploadError && <div style={{ color: P.red, fontSize: 13, marginTop: 12 }}>❌ {uploadError}</div>}
            <div style={{ marginTop: 24, color: P.textMuted, fontSize: 12, lineHeight: 1.6 }}>
              💡 El PDF debe incluir: dolores, deseos, perfil de persona, punto A y B, qué van a lograr
            </div>
          </div>
        </div>
      )}

      {/* ═══ PHASE: QUESTIONS ═══ */}
      {phase === "questions" && (
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "40px 24px", animation: "fadeIn 0.5s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📋</div>
            <h2 style={{ fontFamily: serif, fontSize: 26, marginBottom: 6 }}>Necesito un poco más de info</h2>
            <p style={{ color: P.textMuted, fontSize: 14 }}>
              Respondé estas preguntas para generar la mejor oferta posible.
            </p>
            {pdfName && <div style={{ color: P.textMuted, fontSize: 12, marginTop: 8 }}>📄 {pdfName}</div>}
          </div>

          {genError && (
            <div style={{ background: "rgba(217,64,64,0.1)", border: `1px solid ${P.red}`, borderRadius: 10, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: P.red }}>
              ❌ Error generando la oferta: {genError}. Revisá tus respuestas e intentá de nuevo.
            </div>
          )}

          {questions.map((q, i) => (
            <div key={q.id} style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: P.text, marginBottom: 6 }}>
                {i + 1}. {q.question}
              </label>
              <textarea
                value={q.answer}
                onChange={e => {
                  const updated = [...questions];
                  updated[i] = { ...updated[i], answer: e.target.value };
                  setQuestions(updated);
                }}
                placeholder="Tu respuesta..."
                style={{ ...taStyle, minHeight: 70 }}
              />
            </div>
          ))}

          <button
            onClick={handleGenerate}
            disabled={questions.some(q => !q.answer.trim())}
            style={{
              ...btnGold, width: "100%", justifyContent: "center",
              padding: "14px 20px", borderRadius: 10, fontSize: 15, marginTop: 8,
              opacity: questions.some(q => !q.answer.trim()) ? 0.4 : 1,
            }}
          >
            🔥 Generar oferta completa
          </button>
        </div>
      )}

      {/* ═══ PHASE: GENERATING ═══ */}
      {phase === "generating" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 70px)", padding: 24 }}>
          <div style={{ textAlign: "center", animation: "pulse 2s infinite" }}>
            <Spinner size={40} />
            <div style={{ color: P.accent, fontSize: 16, marginTop: 16, fontWeight: 500 }}>{genProgress}</div>
            <div style={{ color: P.textMuted, fontSize: 13, marginTop: 8 }}>Esto puede tomar 15-30 segundos</div>
          </div>
        </div>
      )}

      {/* ═══ PHASE: RESULTS ═══ */}
      {phase === "results" && offer && (
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "32px 24px", animation: "slideUp 0.5s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🔥</div>
            <h2 style={{ fontFamily: serif, fontSize: 28, marginBottom: 4 }}>Tu oferta está lista</h2>
            <p style={{ color: P.textMuted, fontSize: 14 }}>
              Editá cualquier sección o pedile a la IA que la regenere.
            </p>
          </div>

          {SECTIONS_META.map(section => (
            <SectionCard key={section.key} section={section} data={offer[section.key]}
              onEdit={handleEdit} onRegenerate={handleRegenerate} />
          ))}

          <div style={{ textAlign: "center", marginTop: 24, paddingBottom: 40 }}>
            <button onClick={handleExportPDF} disabled={exportingPDF}
              style={{ ...btnGold, margin: "0 auto", fontSize: 15, padding: "14px 32px", borderRadius: 10, opacity: exportingPDF ? 0.6 : 1 }}>
              {exportingPDF ? "Exportando..." : "📄 Exportar como PDF"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
