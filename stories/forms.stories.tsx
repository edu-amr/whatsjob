import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { FloatingInput, Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const meta = {
  title: "Formulários",
  decorators: [
    (Story) => (
      <div className="flex max-w-sm flex-col items-stretch gap-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;

export const FieldPlayground: StoryObj<typeof Field> = {
  name: "Field",
  args: { label: "Cargo", hint: "Como aparece no anúncio.", error: "" },
  render: (args) => (
    <Field {...args} htmlFor="cargo">
      <Input id="cargo" placeholder="Desenvolvedor front-end" />
    </Field>
  ),
};

export const Inputs: StoryObj = {
  name: "Input",
  render: () => (
    <>
      <Input aria-label="Cargo" placeholder="Desenvolvedor front-end" />
      <FloatingInput label="Cidade" />
      <Input aria-label="Campo desabilitado" placeholder="Desabilitado" disabled />
    </>
  ),
};

export const Textareas: StoryObj = {
  name: "Textarea",
  render: () => <Textarea aria-label="Descrição" placeholder="Conte sobre a vaga" />,
};

export const Selects: StoryObj = {
  name: "Select",
  render: () => (
    <Select>
      <SelectTrigger aria-label="Nível">
        <SelectValue placeholder="Escolha o nível" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="junior">Júnior</SelectItem>
        <SelectItem value="pleno">Pleno</SelectItem>
        <SelectItem value="senior">Sênior</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Checkboxes: StoryObj = {
  name: "Checkbox",
  render: () => (
    <div className="flex items-center gap-3">
      <Checkbox id="aviso" defaultChecked />
      <Label htmlFor="aviso">Receber aviso semanal</Label>
    </div>
  ),
};

export const Radios: StoryObj = {
  name: "RadioGroup",
  render: () => (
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
  ),
};

export const SwitchPlayground: StoryObj<typeof Switch> = {
  name: "Switch",
  args: { size: "md", disabled: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
  render: (args) => <Switch {...args} aria-label="Só remotas" />,
};

export const Sliders: StoryObj = {
  name: "Slider",
  render: () => (
    <>
      <Slider defaultValue={[60]} thumbLabels={["Distância"]} />
      <Slider defaultValue={[20, 80]} thumbLabels={["Mínimo", "Máximo"]} />
    </>
  ),
};
