import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { JobFilters as Filters } from "@/jobs/types";

export function JobFilters({ terms, level, remoteOnly }: Filters) {
  return (
    <form
      key={`${terms}-${level}-${remoteOnly}`}
      action="/vagas"
      role="search"
      className="mt-8 flex flex-col gap-4 md:flex-row md:items-end"
    >
      <Field label="Busca" htmlFor="q" className="flex-1">
        <Input
          id="q"
          name="q"
          maxLength={100}
          defaultValue={terms ?? ""}
          placeholder="React, Java, dados…"
        />
      </Field>
      <Field label="Nível" htmlFor="nivel" className="md:w-52">
        <Select name="nivel" defaultValue={level ?? "all"}>
          <SelectTrigger id="nivel">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="junior">Júnior</SelectItem>
            <SelectItem value="pleno">Pleno</SelectItem>
            <SelectItem value="senior">Sênior</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <div className="flex h-12 items-center gap-3">
        <Switch id="remoto" name="remoto" size="sm" defaultChecked={remoteOnly} />
        <Label htmlFor="remoto">Só remotas</Label>
      </div>
      <Button type="submit">Buscar</Button>
      {(terms || level || remoteOnly) && (
        <Button asChild variant="ghost">
          <Link href="/vagas">Limpar</Link>
        </Button>
      )}
    </form>
  );
}
