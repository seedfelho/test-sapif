"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  FolderOpen,
  RefreshCw,
  SwitchCamera,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface FotoItemInputProps {
  name?: string;
  required?: boolean;
  onFileChange?: (file: File | null) => void;
}

export function FotoItemInput({
  name = "foto",
  required = true,
  onFileChange,
}: FotoItemInputProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraAberta, setCameraAberta] = useState(false);
  const [facingMode, setFacingMode] = useState<"environment" | "user">(
    "environment"
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [erroCamera, setErroCamera] = useState<string | null>(null);

  // Encerra o acesso à câmera de forma segura
  function pararCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraAberta(false);
  }

  // Garante que a câmera desligue se o usuário sair da página
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Sincroniza o arquivo capturado pela câmera com o <input type="file"> do formulário
  function sincronizarArquivoNoInput(file: File | null) {
    if (fileInputRef.current) {
      const dataTransfer = new DataTransfer();
      if (file) {
        dataTransfer.items.add(file);
      }
      fileInputRef.current.files = dataTransfer.files;
    }
    onFileChange?.(file);
  }

  async function iniciarCamera(modo: "environment" | "user" = facingMode) {
    setErroCamera(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setErroCamera(
        "Seu navegador não suporta acesso direto à câmera. Use a opção de escolher arquivo."
      );
      return;
    }

    // Para qualquer transmissão anterior antes de abrir outra
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: modo },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setCameraAberta(true);

      // Aguarda o elemento <video> renderizar para conectar o stream
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setErroCamera(
        "Não foi possível acessar a câmera. Verifique se a permissão foi concedida no navegador."
      );
      setCameraAberta(false);
    }
  }

  function alternarCamera() {
    const proximoModo = facingMode === "environment" ? "user" : "environment";
    setFacingMode(proximoModo);
    iniciarCamera(proximoModo);
  }

  function capturarFoto() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;

        const arquivoFoto = new File([blob], `item-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });

        if (previewUrl) URL.revokeObjectURL(previewUrl);
        const novaUrl = URL.createObjectURL(arquivoFoto);

        setPreviewUrl(novaUrl);
        sincronizarArquivoNoInput(arquivoFoto);
        pararCamera();
      },
      "image/jpeg",
      0.9
    );
  }

  function handleArquivoSelecionado(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (previewUrl) URL.revokeObjectURL(previewUrl);

    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setErroCamera(null);
      onFileChange?.(file);
    } else {
      setPreviewUrl(null);
      onFileChange?.(null);
    }
  }

  function removerFoto() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    sincronizarArquivoNoInput(null);
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Input real escondido para manter validação nativa e envio via FormData */}
      <input
        ref={fileInputRef}
        id={name}
        name={name}
        type="file"
        accept="image/*"
        onChange={handleArquivoSelecionado}
        required={required}
        className="sr-only"
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* Estado 1: Câmera ativa ao vivo dentro do sistema */}
      {cameraAberta && (
        <div className="overflow-hidden rounded-xl border bg-black">
          <div className="relative aspect-video w-full">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 bg-card p-3 border-t">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={pararCamera}
              className="gap-1.5"
            >
              <X className="size-4" />
              Cancelar
            </Button>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={alternarCamera}
                title="Alternar câmera frontal/traseira"
              >
                <SwitchCamera className="size-4" />
              </Button>

              <Button
                type="button"
                size="sm"
                onClick={capturarFoto}
                className="gap-1.5 font-medium"
              >
                <Camera className="size-4" />
                Capturar Foto
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Estado 2: Pré-visualização da foto tirada ou escolhida */}
      {!cameraAberta && previewUrl && (
        <div className="flex flex-col gap-3 rounded-xl border bg-muted/20 p-3">
          <div className="overflow-hidden rounded-lg bg-muted">
            <img
              src={previewUrl}
              alt="Pré-visualização do objeto"
              className="aspect-video max-h-60 w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => iniciarCamera()}
              className="gap-1.5"
            >
              <RefreshCw className="size-3.5" />
              Tirar Outra
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="gap-1.5"
            >
              <FolderOpen className="size-3.5" />
              Trocar Arquivo
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={removerFoto}
              className="gap-1.5 text-destructive hover:text-destructive"
            >
              <Trash2 className="size-3.5" />
              Remover
            </Button>
          </div>
        </div>
      )}

      {/* Estado 3: Escolha inicial entre Câmera ou Arquivo */}
      {!cameraAberta && !previewUrl && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-input bg-muted/30 p-5 sm:p-6 text-center">
          <p className="text-sm font-medium text-foreground">
            Adicione uma foto do objeto encontrado
          </p>
          <p className="text-xs text-muted-foreground">
            Capture diretamente pela câmera ou envie uma imagem do dispositivo
          </p>

          <div className="mt-1 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button
              type="button"
              onClick={() => iniciarCamera()}
              className="h-9 gap-1.5 font-medium"
            >
              <Camera className="size-4" />
              Tirar Foto Agora
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="h-9 gap-1.5"
            >
              <FolderOpen className="size-4" />
              Escolher Arquivo
            </Button>
          </div>
        </div>
      )}

      {erroCamera && (
        <p className="text-xs font-medium text-destructive">{erroCamera}</p>
      )}
    </div>
  );
}