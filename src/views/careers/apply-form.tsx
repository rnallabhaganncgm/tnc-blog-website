"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogClose } from "@/components/ui/dialog";
import { X, Upload } from "lucide-react";

type ApplyFormProps = {
  roleTitle?: string;
};

const formSchema = z.object({
  fullname: z.string().min(2),
  email: z.string().email(),
  ctc: z.string().min(1),
  notice: z.string().min(1),
  linkedin: z.string().optional(),
  telegram: z.string().optional(),
  resume: z.any(),
});

type FormData = z.infer<typeof formSchema>;

export default function ApplyForm({ roleTitle }: ApplyFormProps) {
  const { register, handleSubmit, setValue } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const [fileName, setFileName] = useState<string | null>(null);

  function onSubmit(data: FormData) {
    console.log(data);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setValue("resume", file, { shouldValidate: true });
      setFileName(file.name);
    }
  }

  return (
    <div className="bg-white dark:bg-[#0e0e10] w-full max-w-xl mx-auto p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="relative">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">
            Apply for {roleTitle ?? "this role"}
          </h2>

          <div className="mt-2 h-[3px] w-24 bg-[#06a89a]" />

          <DialogClose asChild>
            <button
              type="button"
              className="absolute top-0 right-0 text-slate-400 hover:text-slate-700 dark:hover:text-gray-300"
              aria-label="Close"
            >
              <X size={28} />
            </button>
          </DialogClose>
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            Fullname*
          </Label>
          <Input
            placeholder="e.g., Meenalakshmi G"
            className="mt-2 h-11 rounded-md bg-white dark:bg-gray-900"
            {...register("fullname")}
          />
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            Email*
          </Label>
          <Input
            type="email"
            placeholder="e.g., meenalakshmi@email.com"
            className="mt-2 h-11 rounded-md bg-white dark:bg-gray-900"
            {...register("email")}
          />
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            Annual CTC (Current)*
          </Label>
          <Select
            onValueChange={(v) =>
              setValue("ctc", v, { shouldValidate: true })
            }
          >
            <SelectTrigger className="mt-2 h-11 rounded-md bg-white dark:bg-gray-900">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="<3 LPA">Less than 3 LPA</SelectItem>
              <SelectItem value="3–6 LPA">3 – 6 LPA</SelectItem>
              <SelectItem value="6–10 LPA">6 – 10 LPA</SelectItem>
              <SelectItem value="10+ LPA">10+ LPA</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            Notice Period (in days)
          </Label>
          <Select
            onValueChange={(v) =>
              setValue("notice", v, { shouldValidate: true })
            }
          >
            <SelectTrigger className="mt-2 h-11 rounded-md bg-white dark:bg-gray-900">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Immediate</SelectItem>
              <SelectItem value="15">15 days</SelectItem>
              <SelectItem value="30">30 days</SelectItem>
              <SelectItem value="60">60 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            LinkedIn ID
          </Label>
          <Input
            placeholder="@meenalax"
            className="mt-2 h-11 rounded-md bg-white dark:bg-gray-900"
            {...register("linkedin")}
          />
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            Telegram ID
          </Label>
          <Input
            placeholder="www.linkedin.com/in/meenal8/"
            className="mt-2 h-11 rounded-md bg-white dark:bg-gray-900"
            {...register("telegram")}
          />
        </div>

        <div>
          <Label className="text-sm text-gray-700 dark:text-gray-300">
            Upload Resume*
          </Label>

          <label className="mt-2 flex flex-col items-center justify-center gap-2 cursor-pointer rounded-md border border-[#cdeeee] dark:border-gray-700 bg-[#e9fffb] dark:bg-gray-800 p-6 text-center">
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              onChange={handleFile}
            />

            <Upload className="h-10 w-10 text-[#8ccfc8]" />

            <p className="text-sm text-slate-600 dark:text-gray-400">
              Drag & drop or click to upload
            </p>
            <p className="text-xs text-slate-400">
              (PDF/DOCX/TXT, Max 5MB)
            </p>

            {fileName && (
              <p className="mt-2 text-sm text-slate-700 dark:text-gray-300">
                {fileName}
              </p>
            )}
          </label>
        </div>

        <Button
          type="submit"
          className="w-full h-14 bg-black text-white rounded-none text-base font-medium"
        >
          Submit Application
        </Button>
      </form>
    </div>
  );
}
