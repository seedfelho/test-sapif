import Link from "next/link";
import { ArrowLeft, PackageOpen } from "lucide-react";
import { LoginForm } from "@/components/login-form";

export default function LoginAdmPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 font-medium">
            <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <PackageOpen className="size-4" />
            </div>
            <span className="font-semibold tracking-tight">SAPIF</span>
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Voltar ao portal
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>

      <div className="relative hidden bg-muted lg:block">
        <img
          src="https://t3.ftcdn.net/jpg/02/56/82/22/240_F_256822296_SIHqcWDO7jZEVxGfy8xQGKWBZBKn9yzR.jpg"
          alt="Ilustração institucional SAPIF"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}