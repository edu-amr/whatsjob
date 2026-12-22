"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { FloatingInput, Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { Example, Section } from "./showcase";

export function Forms() {
  return (
    <Section title="Formulários">
      <Example name="Input" className="flex-col items-stretch">
        <Field label="Cargo" htmlFor="cargo" hint="Como aparece no anúncio.">
          <Input id="cargo" placeholder="Desenvolvedor front-end" />
        </Field>
        <Field label="E-mail" htmlFor="email" error="Informe um e-mail válido.">
          <Input id="email" defaultValue="maria@" />
        </Field>
        <FloatingInput label="Cidade" />
        <Input aria-label="Campo desabilitado" placeholder="Desabilitado" disabled />
      </Example>
      <Example name="Textarea e Select" className="flex-col items-stretch">
        <Field label="Descrição" htmlFor="descricao">
          <Textarea id="descricao" placeholder="Conte sobre a vaga" />
        </Field>
        <Select>
          <SelectTrigger aria-label="Nível">
            <SelectValue placeholder="Escolha o nível" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Nível</SelectLabel>
              <SelectItem value="junior">Júnior</SelectItem>
              <SelectItem value="pleno">Pleno</SelectItem>
              <SelectItem value="senior">Sênior</SelectItem>
              <SelectItem value="lead" disabled>
                Liderança
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Example>
      <Example name="Checkbox e RadioGroup" className="flex-col items-start">
        {[
          { id: "aviso", text: "Receber aviso semanal", checked: true },
          { id: "todas", text: "Algumas selecionadas", checked: "indeterminate" as const },
          { id: "nao", text: "Não marcado", checked: false },
        ].map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <Checkbox id={item.id} defaultChecked={item.checked} />
            <Label htmlFor={item.id}>{item.text}</Label>
          </div>
        ))}
        <RadioGroup defaultValue="remoto" aria-label="Modalidade">
          {["remoto", "híbrido", "presencial"].map((mode) => (
            <div key={mode} className="flex items-center gap-3">
              <RadioGroupItem id={mode} value={mode} />
              <Label htmlFor={mode} className="capitalize">
                {mode}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </Example>
      <Example name="Switch e Slider" className="flex-col items-start gap-6">
        <div className="flex items-center gap-3">
          <Switch id="remotas" defaultChecked />
          <Label htmlFor="remotas">Só remotas</Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch id="pequeno" size="sm" />
          <Label htmlFor="pequeno">Tamanho sm</Label>
        </div>
        <Slider defaultValue={[60]} thumbLabels={["Distância"]} />
        <Slider defaultValue={[20, 80]} thumbLabels={["Mínimo", "Máximo"]} />
      </Example>
    </Section>
  );
}
