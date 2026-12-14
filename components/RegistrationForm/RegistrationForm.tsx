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
import { registerUser } from "@/lib/api/api";

const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(16, "Name must be at most 16 characters."),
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

export default function RegistrationForm() {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      mode: "onChange",
      defaultValues: {
        name: "",
        email: "",
        password: "",
      },
  })

  const { isSubmitting } = form.formState;

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      await registerUser(data.email, data.password, data.name);
      toast.success(`Welcome, ${data.name}! You succesfully submitted the data! Now the entire world knows that your password is - ${data.password}!`);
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
        <DialogTrigger render={<Button variant="default" className="py-[14px] px-8 w-full max-w-[171px] h-12 leading-[1.25] tracking-tight text-bg-primary bg-button hover:bg-button-hover hover:text-bg-primary focus:bg-button-hover focus:text-bg-primary focus:outline-none active:bg-transparent active:border active:border-button-hover active:text-main transition-colors duration-250 ease-in-out rounded-[30px]">Registration</Button>} />
        <DialogContent className="sm:max-w-sm w-[566px] sm:max-w-xl max-h-[90vh] overflow-y-auto no-scrollbar">
            <DialogHeader>
              <DialogTitle>Registration</DialogTitle>
              <DialogDescription>
                Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information.
              </DialogDescription>
            </DialogHeader>
            <form id="registration-form" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                  <Controller
                    name="name"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Label htmlFor="name" className="sr-only">Name</Label>
                        <Input {...field} id="name" name="name" aria-invalid={fieldState.invalid} placeholder="Name" />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Label htmlFor="email" className="sr-only">Email</Label>
                        <Input {...field} type="email" id="email" name="email" aria-invalid={fieldState.invalid} placeholder="Email" />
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
                        <Label htmlFor="password" className="sr-only">Email</Label>
                        <div className="relative w-full">
                          <Input {...field} type={showPassword ? "text" : "password"} id="password" name="password" aria-invalid={fieldState.invalid} placeholder="Password" />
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
            <Button form="registration-form" type="submit" disabled={isSubmitting} className="flex justify-center items-center h-[52px] font-medium text-base/[1.25] text-bg-primary bg-button hover:bg-button-hover focus:bg-button-hover rounded-[30px] active:bg-transparent active:border active:border-button active:text-main transition-colors duration-250 ease-in-out">{isSubmitting ? "Signing Up..." : "Sign Up"}</Button>
          </DialogContent>
      </Dialog>
    </>
  );
}