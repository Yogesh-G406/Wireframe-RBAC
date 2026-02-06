"use client"

import React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Building2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"

export default function MfaPage() {
  const router = useRouter()
  const { verifyMfa } = useAuth()
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
  const [countdown, setCountdown] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleVerify = useCallback(async (code: string) => {
    setLoading(true)
    setError(false)
    try {
      const success = await verifyMfa(code)
      if (success) {
        router.push("/dashboard")
      } else {
        setError(true)
        setShake(true)
        setTimeout(() => {
          setShake(false)
          setDigits(Array(6).fill(""))
          inputRefs.current[0]?.focus()
        }, 500)
      }
    } catch {
      setError(true)
      setShake(true)
      setTimeout(() => {
        setShake(false)
        setDigits(Array(6).fill(""))
        inputRefs.current[0]?.focus()
      }, 500)
    } finally {
      setLoading(false)
    }
  }, [verifyMfa, router])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const newDigits = [...digits]
    newDigits[index] = value.slice(-1)
    setDigits(newDigits)
    setError(false)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all digits filled
    if (value && index === 5 && newDigits.every((d) => d !== "")) {
      handleVerify(newDigits.join(""))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
    if (pasted.length === 6) {
      const newDigits = pasted.split("")
      setDigits(newDigits)
      inputRefs.current[5]?.focus()
      handleVerify(pasted)
    }
  }

  const allFilled = digits.every((d) => d !== "")

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted px-4">
      <div className="w-full max-w-md">
        <Card className={cn("border-border transition-transform", shake && "animate-shake")}>
          <CardHeader className="items-center text-center">
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
              <Building2 className="h-7 w-7 text-primary-foreground" />
            </div>
            <CardTitle className="text-xl">Multi-Factor Authentication</CardTitle>
            <CardDescription>Enter the 6-digit code from your authenticator app</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            {error && (
              <div className="rounded-md bg-destructive/10 px-3 py-2 text-center text-sm text-destructive">
                Invalid code. Please try again.
              </div>
            )}

            {/* OTP Input */}
            <div className="flex justify-center gap-2" onPaste={handlePaste}>
              {digits.map((digit, index) => (
                <Input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={cn(
                    "h-12 w-12 text-center text-lg font-semibold",
                    error && "border-destructive"
                  )}
                  aria-label={`Digit ${index + 1}`}
                />
              ))}
            </div>

            <Button
              className="w-full"
              disabled={!allFilled || loading}
              onClick={() => handleVerify(digits.join(""))}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify"
              )}
            </Button>

            <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
              <button
                type="button"
                className="text-primary underline-offset-4 hover:underline"
              >
                Lost your device? Contact Security
              </button>
              {countdown > 0 ? (
                <p>Resend code in {countdown}s</p>
              ) : (
                <button
                  type="button"
                  className="text-primary underline-offset-4 hover:underline"
                  onClick={() => setCountdown(60)}
                >
                  Resend code
                </button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}
