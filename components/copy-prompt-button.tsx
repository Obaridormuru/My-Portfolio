"use client"

import { useState } from "react"
import { Check, CircleAlert, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

type CopyPromptButtonProps = {
  prompt: string
  title: string
}

export function CopyPromptButton({ prompt, title }: CopyPromptButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      setStatus("copied")
    } catch {
      setStatus("error")
    }
  }

  const label = status === "copied" ? "Copied" : status === "error" ? "Try again" : "Copy"
  const Icon = status === "copied" ? Check : status === "error" ? CircleAlert : Copy

  return (
    <>
      <Button
        className="prompt-copy-button"
        variant="outline"
        size="sm"
        type="button"
        aria-label={`${label} prompt: ${title}`}
        onClick={copyPrompt}
      >
        <Icon aria-hidden="true" data-icon="inline-start" />
        {label}
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied" ? `${title} copied to clipboard` : status === "error" ? `Could not copy ${title}. Try again.` : ""}
      </span>
    </>
  )
}
