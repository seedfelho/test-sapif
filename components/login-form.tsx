"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [avisoSenha, setAvisoSenha] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/admin");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="font-heading text-2xl font-bold">
            Acesso Administrativo
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            Entre com suas credenciais para gerenciar os itens
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemplo@sapif.edu.br"
            required
          />
        </Field>

        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Senha</FieldLabel>
            <button
              type="button"
              onClick={() => setAvisoSenha(!avisoSenha)}
              className="ml-auto text-xs text-primary underline-offset-4 hover:underline"
            >
              Esqueceu a senha?
            </button>
          </div>
          <Input
            id="password"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
          {avisoSenha && (
            <FieldDescription className="text-xs text-foreground">
              Solicite a redefinição da sua senha ao Administrador Master do
              sistema.
            </FieldDescription>
          )}
        </Field>

        <Field>
          <Button type="submit" className="w-full font-medium">
            Entrar
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}