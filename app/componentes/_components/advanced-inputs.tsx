"use client";

import { Combobox } from "@/components/ui/combobox";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { FileUpload } from "@/components/ui/file-upload";
import { InputOtp } from "@/components/ui/input-otp";
import { NumberInput } from "@/components/ui/number-input";
import { Rating, RatingDisplay } from "@/components/ui/rating";
import { TagInput } from "@/components/ui/tag-input";

import { Example, Section } from "./showcase";

const CITIES = ["São Paulo", "Brasília", "Belém", "Florianópolis", "Goiânia", "Recife"].map(
  (city) => ({ value: city, label: city }),
);

const CURRENCY = { style: "currency", currency: "BRL" } as const;

export function AdvancedInputs() {
  return (
    <Section title="Campos avançados">
      <Example name="Combobox" className="flex-col items-stretch">
        <Field label="Cidade" htmlFor="combobox-cidade" hint="A busca ignora acentos.">
          <Combobox id="combobox-cidade" options={CITIES} placeholder="Escolha a cidade" />
        </Field>
        <Combobox aria-label="Desabilitado" options={CITIES} disabled />
      </Example>
      <Example name="NumberInput" className="flex-col items-stretch">
        <Field label="Anos de experiência" htmlFor="experiencia">
          <NumberInput id="experiencia" defaultValue={2} min={0} max={40} />
        </Field>
        <Field label="Pretensão salarial" htmlFor="salario">
          <NumberInput
            id="salario"
            defaultValue={4500}
            min={0}
            step={500}
            formatOptions={CURRENCY}
          />
        </Field>
      </Example>
      <Example name="InputOtp" className="flex-col items-start">
        <InputOtp aria-label="Código de verificação" />
        <InputOtp aria-label="Código inválido" length={4} defaultValue="12" aria-invalid />
      </Example>
      <Example name="TagInput" className="flex-col items-stretch">
        <Field label="Tecnologias" htmlFor="tecnologias" hint="Enter ou vírgula para adicionar.">
          <TagInput
            id="tecnologias"
            defaultValue={["React", "Node.js"]}
            placeholder="Adicionar tecnologia"
          />
        </Field>
      </Example>
      <Example name="DatePicker" className="flex-col items-stretch">
        <Field label="Disponível a partir de" htmlFor="disponibilidade">
          <DatePicker id="disponibilidade" />
        </Field>
      </Example>
      <Example name="Rating" className="flex-col items-start">
        <Rating defaultValue={3} />
        <Rating aria-label="Avaliação desabilitada" defaultValue={2} size="sm" disabled />
        <RatingDisplay value={4.5} size="lg" />
      </Example>
      <Example name="FileUpload" wide className="flex-col items-stretch">
        <FileUpload
          aria-label="Enviar currículo"
          accept=".pdf,.doc,.docx"
          maxSize={5 * 1024 * 1024}
          multiple
          hint="PDF ou Word, até 5 MB."
        />
      </Example>
    </Section>
  );
}
