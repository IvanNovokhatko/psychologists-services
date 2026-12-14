import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { Eye, EyeOff } from "lucide-react";
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { loginUser } from "@/lib/api/api";

const formSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 characters.")
    .max(20, "Password must be at most 20 characters.")
})

export default function LoginForm() {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      mode: "onChange",
      defaultValues: {
        email: "",
        password: "",
      },
  })

  const { isSubmitting } = form.formState;

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      const user = await loginUser(data.email, data.password);
      toast.success(`Welcome! Thanks for logging in, ${user.displayName || "User"}, we very appreciate it and will steal your password immediately!`);
      form.reset();
      setOpen(false);
    } catch {}
  }

  return (
    <>
      <Dialog open={open} onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) {
          form.reset();
          setShowPassword(false);
        }
      }}>
        <DialogTrigger render={<Button variant="default" className="py-[14px] px-8 w-full max-w-[124px] h-12 leading-[1.25] tracking-tight text-main bg-transparent border border-border hover:border-button hover:bg-transparent focus:border-button focus:bg-transparent focus:outline-none active:border-button active:bg-button active:text-bg-primary transition-colors duration-250 ease-in-out rounded-[30px]">Log In</Button>} />
        <DialogContent className="sm:max-w-sm w-[566px] sm:max-w-xl max-h-[90vh] overflow-y-auto no-scrollbar">
            <DialogHeader>
              <DialogTitle>Log In</DialogTitle>
              <DialogDescription>
                Welcome back! Please enter your credentials to access your account and continue your search for a psychologist.
              </DialogDescription>
            </DialogHeader>
            <form id="log-in-form" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>

                  <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Label htmlFor="login-email" className="sr-only">Email</Label>
                        <Input {...field} type="email" id="login-email" name="login-email" aria-invalid={fieldState.invalid} placeholder="Email" />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="password"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Label htmlFor="login-password" className="sr-only">Password</Label>
                        <div className="relative w-full">
                          <Input {...field} type={showPassword ? "text" : "password"} id="login-password" name="login-password" aria-invalid={fieldState.invalid} placeholder="Password" />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-[18px] top-1/2 -translate-y-1/2 text-main hover:opacity-70 transition-opacity cursor-pointer"
                          >
                            {showPassword ? (
                              <Eye className="size-5" />
                            ) : (
                              <EyeOff className="size-5" />
                            )}
                          </button>
                        </div>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  
                </FieldGroup>
            </form>
            <Button form="log-in-form" type="submit" disabled={isSubmitting} className="flex justify-center items-center h-[52px] font-medium text-base/[1.25] text-bg-primary bg-button hover:bg-button-hover focus:bg-button-hover rounded-[30px] active:bg-transparent active:border active:border-button active:text-main transition-colors duration-250 ease-in-out">{isSubmitting ? "Logging In..." : "Log In"}</Button>
          </DialogContent>
      </Dialog>
    </>
  );
}