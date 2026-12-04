"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { referralOptions, serviceOptions } from "@/data/budget";
import { ArrowUpRight, WhatsAppIcon } from "@/components/icons";

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  referral: string;
  notes: string;
};

const emptyForm: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  location: "",
  referral: "",
  notes: "",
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
    if (!form.phone.trim()) {
      next.phone = "Informe seu WhatsApp.";
    } else if (form.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Informe um número válido com DDD.";
    }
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
      `Nome: ${form.name.trim()}`,
      `WhatsApp: ${form.phone.trim()}`,
      `Serviço: ${form.service}`,
      form.date ? `Data prevista: ${formatDate(form.date)}` : "",
      form.location.trim() ? `Local do evento: ${form.location.trim()}` : "",
      form.referral ? `Como conheceu meu trabalho: ${form.referral}` : "",
      form.notes.trim() ? `Informações adicionais: ${form.notes.trim()}` : "",
    ].filter(Boolean);

    const url = whatsappLink(lines.join("\n"));
    setWaUrl(url);
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (sent) {
    return (
      <div className="border border-white/12 bg-surface/60 p-7 sm:p-10" aria-live="polite">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-dim">
          Pedido preparado
        </p>
        <h2 className="mt-4 font-display text-3xl font-medium text-ink">
          Agora é só enviar no WhatsApp.
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
          Abrimos o WhatsApp em outra aba com a sua mensagem pronta. Se a janela
          não abrir, use o botão abaixo.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-transform hover:-translate-y-0.5"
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
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-white hover:text-white"
          >
            Enviar outro pedido
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome completo" htmlFor="name" required error={errors.name} className="sm:col-span-2">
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

        <Field label="WhatsApp" htmlFor="phone" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            className="field"
            placeholder="(79) 9 9999-9999"
            aria-invalid={Boolean(errors.phone)}
          />
        </Field>

        <Field label="Serviço desejado" htmlFor="service" required error={errors.service}>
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

        <Field label="Data prevista para o evento" htmlFor="date">
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={(event) => update("date", event.target.value)}
            className="field [color-scheme:dark]"
          />
        </Field>

        <Field label="Local do evento" htmlFor="location">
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

        <Field label="Como conheceu meu trabalho?" htmlFor="referral" className="sm:col-span-2">
          <select
            id="referral"
            name="referral"
            value={form.referral}
            onChange={(event) => update("referral", event.target.value)}
            className="field"
          >
            <option value="">Selecione</option>
            {referralOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Informações adicionais" htmlFor="notes" className="sm:col-span-2">
          <textarea
            id="notes"
            name="notes"
            rows={5}
            value={form.notes}
            onChange={(event) => update("notes", event.target.value)}
            className="field resize-y"
            placeholder="Horário, número de convidados, referências, o que você imagina para o registro..."
          />
        </Field>
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-relaxed text-dim">
          Ao enviar, o WhatsApp abre com a mensagem pronta. Você decide se envia.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-neutral-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-200"
        >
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
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55"
      >
        {label}
        {required ? <span className="text-white/30">*</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-[11px] text-white/60" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
