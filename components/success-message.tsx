"use client";

import { CheckCircle } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";

export interface SuccessMessageProps {
  open: boolean;
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  open, title, message, buttonText, onContinue,
}: SuccessMessageProps) {
  return (
    <Dialog open={open} onOpenChange={value => !value && onContinue()}>
      <DialogContent className="border-0 bg-white text-slate-900 sm:max-w-md">
        <DialogHeader className="items-center text-center">
          <CheckCircle aria-hidden="true" className="mb-2 size-14 text-emerald-600" />
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <DialogDescription className="text-base">{message}</DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <button autoFocus onClick={onContinue}
            className="rounded-md bg-[#00418d] px-6 py-3 font-medium text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-300">
            {buttonText}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
