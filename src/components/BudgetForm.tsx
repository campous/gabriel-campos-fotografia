"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { serviceOptions } from "@/data/budget";
import { ArrowUpRight, WhatsAppIcon } from "@/components/icons";

type FormState = {
  name: string;
  service: string;
  date: string;
  location: string;
};

const emptyForm: FormState = {
  name: "",
  service: "",
  date: "",
  location: "",
};

function formatDate(value: string) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return value;
  return `${day}/${month}/${year}`;
}

export function BudgetForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const requested = new URLSearchParams(window.location.search).get("servico");
      if (!requested) return;
      const match = serviceOptions.find(
        (option) => option.toLowerCase() === requested.toLowerCase()
      );
      if (match) {
        setForm((current) => ({ ...current, service: match }));
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Informe seu nome.";
    if (!form.service) next.service = "Selecione o serviço desejado.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const lines = [
      "Olá, Gabriel! Gostaria de solicitar um orçamento.",
      "",
      `*Nome:* ${form.name.trim()}`,
      `*Serviço:* ${form.service}`,
      `*Data prevista:* ${form.date ? formatDate(form.date) : "A definir"}`,
      `*Local do evento:* ${form.location.trim() || "A combinar"}`,
    ];

    const url = whatsappLink(lines.join("\n"));
    setWaUrl(url);
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (sent) {
    return (
      <div className="form-success py-3" aria-live="polite">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-dim">
          Pedido preparado
        </p>
        <h2 className="mt-5 font-display text-[clamp(2rem,4vw,2.8rem)] leading-[1.02] font-medium tracking-[-0.025em] text-ink">
          Agora é só enviar
          <br />
          no WhatsApp.
        </h2>
        <p className="mt-5 max-w-md text-[14px] leading-relaxed text-muted">
          Abrimos o WhatsApp em outra aba com a sua mensagem pronta. Se a janela
          não abrir, use o botão abaixo.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Abrir WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setErrors({});
              setSent(false);
              setWaUrl("");
            }}
            className="btn btn-outline"
          >
            Enviar outro pedido
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-9">
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <Field
          label="Nome completo"
          htmlFor="name"
          required
          error={errors.name}
          className="sm:col-span-2"
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            className="field"
            placeholder="Como posso te chamar?"
            aria-invalid={Boolean(errors.name)}
          />
        </Field>

        <Field
          label="Serviço desejado"
          htmlFor="service"
          required
          error={errors.service}
        >
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
            className="field"
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">Selecione</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Data prevista" htmlFor="date">
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={(event) => update("date", event.target.value)}
            className="field [color-scheme:dark]"
          />
        </Field>

        <Field label="Local do evento" htmlFor="location" className="sm:col-span-2">
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={(event) => update("location", event.target.value)}
            className="field"
            placeholder="Cidade, bairro ou espaço"
          />
        </Field>
      </div>

      <div className="flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-relaxed text-dim">
          Ao enviar, o WhatsApp abre com a mensagem pronta. Você decide se envia.
        </p>
        <button type="submit" className="btn btn-primary group">
          Solicitar orçamento
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required = false,
  error,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`field-group ${className}`}>
      <label
        htmlFor={htmlFor}
        className="field-label mb-1 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/50"
      >
        {label}
        {required ? <span className="text-white/25">*</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-2 text-[11px] text-white/60" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
