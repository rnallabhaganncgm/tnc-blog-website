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
import { X } from "lucide-react";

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
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const [fileName, setFileName] = useState<string | null>(null);

  function onSubmit(data: FormData) {
    console.log("FORM DATA:", data);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setValue("resume", file, { shouldValidate: true });
      setFileName(file.name);
    }
  }

  return (
    <div className="bg-white w-full max-w-xl mx-auto p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="relative">
          <h2 className="text-lg font-medium">
            Apply for {roleTitle ?? "this role"}
          </h2>

          <div className="mt-2 h-1 w-70 bg-[#06a89a]" />
          <DialogClose asChild>
            <button
              type="button"
              className="absolute top-0 right-0 text-slate-400 hover:text-slate-700"
              aria-label="Close"
            >
              <X size={30} />
            </button>
          </DialogClose>
        </div>
        <div>
          <Label className="text-sm">Fullname*</Label>
          <Input
            placeholder="e.g., Meenalakshmi G"
            className="mt-2 h-11"
            {...register("fullname")}
          />
        </div>
        <div>
          <Label className="text-sm">Email*</Label>
          <Input
            type="email"
            placeholder="e.g., meenalakshmi@email.com"
            className="mt-2 h-11"
            {...register("email")}
          />
        </div>
        <div>
          <Label className="text-sm">Annual CTC (Current)*</Label>
          <Select
            onValueChange={(v) =>
              setValue("ctc", v, { shouldValidate: true })
            }
          >
            <SelectTrigger className="mt-2 h-11 w-full">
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
          <Label className="text-sm">Notice Period (in days)</Label>
          <Select
            onValueChange={(v) =>
              setValue("notice", v, { shouldValidate: true })
            }
          >
            <SelectTrigger className="mt-2 h-11 w-full">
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
          <Label className="text-sm">LinkedIn ID</Label>
          <Input
            placeholder="@meenalax"
            className="mt-2 h-11"
            {...register("linkedin")}
          />
        </div>
        <div>
          <Label className="text-sm">Telegram ID</Label>
          <Input
            placeholder="t.me/username"
            className="mt-2 h-11"
            {...register("telegram")}
          />
        </div>
        <div>
          <Label className="text-sm">Upload Resume*</Label>

          <label className="mt-2 block cursor-pointer rounded-md border bg-[#e9fffb] p-6 text-center">
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              onChange={handleFile}
            />

            <div className="flex flex-col items-center gap-2">
              <svg
                width="40"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                className="opacity-60"
              >
                <path
                  d="M12 3v10"
                  stroke="#06a89a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M7 10l5-5 5 5"
                  stroke="#06a89a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                  stroke="#06a89a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              <p className="text-sm text-slate-600">
                Drag & drop or click to upload
              </p>
              <p className="text-xs text-slate-400">
                PDF / DOCX / JPG / PNG (Max 5MB)
              </p>

              {fileName && (
                <p className="mt-2 text-sm text-slate-700">{fileName}</p>
              )}
            </div>
          </label>
        </div>
        <Button
          type="submit"
          className="w-full bg-black text-white py-6 text-md rounded-none"
        >
          Submit Application
        </Button>
      </form>
    </div>
  );
}
