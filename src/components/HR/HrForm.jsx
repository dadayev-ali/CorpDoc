"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import toast from "react-hot-toast";
import { getAiResponse } from "@/actions/actions";
import { Eye, Copy, Download, Trash2 } from "lucide-react";

import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

function HrForm({ fields, title }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastResponse, setLastResponse] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    mode: "all",
    reValidateMode: "onChange",
  });

  const downloadWord = async () => {
    if (!lastResponse) return;

    try {
      const lines = lastResponse.split("\n");
      const paragraphs = lines.map(
        (line) =>
          new Paragraph({
            children: [
              new TextRun({
                text: line,
                font: "Arial",
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),
      );

      const doc = new Document({
        sections: [{ children: paragraphs }],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `${title || "hr-sened"}.docx`);
      toast.success("Word sənədi yükləndi!");
    } catch (error) {
      toast.error("Word sənədi yaradılarkən xəta baş verdi.");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(lastResponse);
    toast.success("Mətn kopyalandı!");
  };

  const handleReset = () => {
    reset();
    setLastResponse("");
    toast.success("Form təmizləndi");
  };

  const onValid = async (data) => {
    const formatted = {};
    fields.forEach((field) => {
      formatted[field.label] = data[field.id];
    });

    const dataDetails = Object.entries(formatted)
      .map(([label, value]) => `- ${label}: ${value}`)
      .join("\n");

    const aiPrompt = `
Sən peşəkar bir HR mütəxəssisisən. Aşağıdakı məlumatlar əsasında rəsmi sənəd layihəsi hazırla.

Sənədin Növü: ${title}

Sənəd üçün lazım olan detallar:
${dataDetails}

Tələblər:
- Sənəd Azərbaycan Respublikasının Əmək Məcəlləsinə tam uyğun olmalıdır.
- Rəsmi, korporativ və hüquqi dildən istifadə et.
- Sənədin strukturunda başlıq, məzmun, qərar hissəsi və imza yerləri mütləq olsun.
- Əgər qeyd olunan detallar arasında tarix və ya ad yoxdursa, onlar üçün "__________" (boşluq) saxla.
- İmza üçün də "__________" bu şəkildə boşluq saxla.

Əsas: 
- Cavabda yalnız sənədin mətni olsun.
- Heç bir giriş, yekun şərhi və ya izahat əlavə etmə. 
- Cavab sənədin öz başlığı ilə başlamalıdır.
- Word sənədinə birbaşa uyğun olması üçün Markdown ( ** , # , * ) işarələrindən istifadə etmə.
- QƏTİ QADAĞADIR: Cavabda sənədin özündən başqa heç bir mətn yazma.
`;

    try {
      const loadingToast = toast.loading("Sənəd hazırlanır...");
      const result = await getAiResponse(aiPrompt);
      toast.dismiss(loadingToast);

      if (result.success) {
        setLastResponse(result.text);
        toast.success("Sənəd hazırdır!");
        setTimeout(() => setIsModalOpen(true), 150);
      } else {
        toast.error(`Xəta: ${result.error}`);
      }
    } catch (err) {
      toast.error("Gözlənilməz xəta baş verdi.");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onValid)}>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div
              key={field.id}
              className="py-3 px-4 border border-gray-100 rounded-lg bg-white shadow-sm"
            >
              <label className="block font-bold text-sm text-gray-900 mb-1">
                {field.label}
              </label>
              <Controller
                name={field.id}
                control={control}
                rules={{ required: `${field.label} mütləqdir` }}
                render={({ field: { onChange, value } }) => (
                  <Textarea
                    value={value || ""}
                    onChange={onChange}
                    placeholder={field.label}
                    className={errors[field.id] ? "border-red-500" : ""}
                  />
                )}
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            className="px-5 py-5 text-lg flex items-center gap-2"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            <Trash2 className="w-5 h-5 text-gray-500" />
            Təmizlə
          </Button>

          <Button
            type="submit"
            className="px-8 py-5 text-lg text-white transition-all active:scale-95 shadow-md"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <Spinner className="w-5 h-5" />
                <span>Hazırlanır...</span>
              </div>
            ) : (
              "Sənədi hazırla"
            )}
          </Button>

          {lastResponse && !isSubmitting && (
            <Button
              type="button"
              variant="ghost"
              className="text-primary font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-left-2"
              onClick={() => setIsModalOpen(true)}
            >
              <Eye className="w-5 h-5" />
              Sonuncu sənədə bax
            </Button>
          )}
        </div>
      </form>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-200 max-h-[90vh] flex flex-col p-0 overflow-hidden shadow-2xl border-none">
          <DialogHeader className="p-6 pb-2 bg-white">
            <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </DialogTitle>
            <DialogDescription className="text-sm">
              Sənəd rəsmi formatda uğurla yaradıldı.
            </DialogDescription>
          </DialogHeader>

          <div
            className="flex-1 overflow-y-auto px-8 py-6 bg-white scroll-smooth"
            style={{
              transform: "translateZ(0)",
              backfaceVisibility: "hidden",
              WebkitFontSmoothing: "antialiased",
            }}
          >
            <div className="whitespace-pre-wrap font-sans text-[16px] leading-[1.6] text-slate-800 tracking-tight select-text">
              {lastResponse}
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3 p-4 border-t bg-slate-50/80 backdrop-blur-md">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="px-6"
            >
              Bağla
            </Button>

            <Button
              variant="secondary"
              onClick={copyToClipboard}
              className="gap-2 px-6"
            >
              <Copy className="w-4 h-4" />
              Kopyala
            </Button>

            <Button
              onClick={downloadWord}
              className="gap-2 px-6 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 transition-all"
            >
              <Download className="w-4 h-4" />
              Word olaraq yüklə
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default HrForm;
