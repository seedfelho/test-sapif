"use client";

import { useState } from "react";
import { ShieldAlert, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { USUARIOS_MOCK } from "@/lib/mock-data";
import { PerfilUsuario, UsuarioAdmin } from "@/types/sapif";

export default function UsuariosMasterPage() {
  const [usuarios, setUsuarios] = useState<UsuarioAdmin[]>(USUARIOS_MOCK);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [perfil, setPerfil] = useState<PerfilUsuario>("ADMIN");

  function handleCriarUsuario(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const novo: UsuarioAdmin = {
      id: `usr-${Date.now()}`,
      nome,
      email,
      perfil,
      ativo: true,
      criadoEm: new Date().toISOString().slice(0, 10),
    };
    setUsuarios([novo, ...usuarios]);
    setNome("");
    setEmail("");
    setSenha("");
    setPerfil("ADMIN");
  }

  return (
    <>
      <header className="flex h-14 sm:h-16 shrink-0 items-center justify-between gap-3 border-b bg-background px-3 sm:px-4">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="-ml-1" />
          <span className="text-sm font-medium text-muted-foreground">
            Administração de Acesso
          </span>
        </div>
        <Badge className="gap-1 shrink-0">
          <ShieldAlert className="size-3" />
          <span>Master</span>
        </Badge>
      </header>

      <div className="mx-auto grid w-full max-w-5xl flex-1 gap-6 p-4 sm:p-6 md:grid-cols-5">
        <Card className="h-fit md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading text-lg">
              <UserPlus className="size-5 text-primary" />
              Novo Usuário
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCriarUsuario} className="flex flex-col gap-4">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="nomeUsuario">Nome / Setor</FieldLabel>
                  <Input
                    id="nomeUsuario"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex: Guarita Bloco A"
                    className="h-9 text-base sm:text-sm"
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="emailUsuario">Email de Login</FieldLabel>
                  <Input
                    id="emailUsuario"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="setor@sapif.edu.br"
                    className="h-9 text-base sm:text-sm"
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="senhaUsuario">Senha Inicial</FieldLabel>
                  <Input
                    id="senhaUsuario"
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="h-9 text-base sm:text-sm"
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="perfilUsuario">Nível de Acesso</FieldLabel>
                  <select
                    id="perfilUsuario"
                    value={perfil}
                    onChange={(e) =>
                      setPerfil(e.target.value as PerfilUsuario)
                    }
                    className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-base sm:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <option value="ADMIN">Administrador Padrão</option>
                    <option value="MASTER">Administrador Master</option>
                  </select>
                </Field>
              </FieldGroup>

              <Button type="submit" className="mt-2 h-9 w-full">
                Criar Usuário
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3 md:col-span-3">
          <h2 className="font-heading text-lg font-semibold">
            Usuários Cadastrados ({usuarios.length})
          </h2>

          {usuarios.map((usr) => (
            <Card key={usr.id} className="py-3">
              <CardContent className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-foreground">
                      {usr.nome}
                    </span>
                    <Badge
                      variant={usr.perfil === "MASTER" ? "default" : "secondary"}
                    >
                      {usr.perfil === "MASTER" ? "Master" : "Admin Padrão"}
                    </Badge>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">
                    {usr.email}
                  </p>
                </div>

                <span className="shrink-0 text-xs text-muted-foreground">
                  Criado em{" "}
                  {new Date(`${usr.criadoEm}T12:00:00`).toLocaleDateString(
                    "pt-BR"
                  )}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}