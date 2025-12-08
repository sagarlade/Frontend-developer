"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "./ui/scroll-area";

type JsonExportDialogProps = {
  jsonData: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const JsonExportDialog = ({ jsonData, open, onOpenChange }: JsonExportDialogProps) => {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = async () => {
    if (jsonData) {
      await navigator.clipboard.writeText(jsonData);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Exported JSON Structure</DialogTitle>
          <DialogDescription>
            Here is the JSON representation of your page hierarchy.
          </DialogDescription>
        </DialogHeader>
        <div className="relative">
          <ScrollArea className="h-96 w-full rounded-md border p-4">
            <pre className="text-sm">{jsonData}</pre>
          </ScrollArea>
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 h-8 w-8"
            onClick={copyToClipboard}
          >
            {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            <span className="sr-only">Copy JSON</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JsonExportDialog;
