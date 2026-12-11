import type { Psychologist } from "@/types/psychologist";
import Image from "next/image";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock } from "lucide-react";
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const phoneRegex = /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/;

const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters.")
    .max(16, "Namme must be at most 16 characters."),
  phone: z
    .string()
    .min(9, "Phone number is too short.")
    .max(13, "Phone number is too long.")
    .regex(phoneRegex, "Invalid phone number format."),
  meetingTime: z.string().time({ message: "Please select a valid time." }),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  comment: z
    .string()
    .max(300, "Comment is too long")
    .optional()
})

interface AppointmentFormProps {
  psychologist: Psychologist;
};

const TIME_SLOTS = [
  { value: "09:00", label: "09 : 00" },
  { value: "09:30", label: "09 : 30" },
  { value: "10:00", label: "10 : 00" },
  { value: "10:30", label: "10 : 30" },
];

export default function AppointmentForm({ psychologist }: AppointmentFormProps) {

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      phone: "",
      meetingTime: "",
      email: "",
      comment: "",
    },
  })

  function onSubmit(data: z.infer<typeof formSchema>) {
    toast.success("You succesfully submitted the data!");
    console.log(data);
    form.reset();
  }

  return (
    <>
      <Dialog>
        <form id="appointment-form" onSubmit={form.handleSubmit(onSubmit)}>
          <DialogTrigger render={<Button variant="default" className="mt-10 py-[14px] px-8 w-full max-w-[227px] h-12 leading-[1.25] tracking-tight font-medium text-bg-primary bg-button hover:bg-button-hover hover:text-bg-primary focus:bg-button-hover focus:text-bg-primary focus:outline-none active:bg-transparent active:border active:border-button-hover active:text-main transmition-background duration-250 ease-in-out rounded-[30px]">Make an appointment</Button>} />
          <DialogContent className="sm:max-w-sm w-150 sm:max-w-xl max-h-[90vh] overflow-y-auto no-scrollbar">
            <DialogHeader>
              <DialogTitle>Make an appointment with a psychologists</DialogTitle>
              <DialogDescription>
                You are on the verge of changing your life for the better. Fill out the short form below to book your personal appointment with a professional psychologist. We guarantee confidentiality and respect for your privacy.
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-[14px] items-center">
              <Image src={psychologist.avatar_url} alt={psychologist.name} width={44} height={44} className="rounded-2xl bg-[#e0e0e0] h-11 w-11"></Image>

              <div className="flex flex-col gap-1">
                <p className="font-medium text-xs/[1.33] text-text">Your psychologists</p>
                <h3 className="font-medium leading-[1.5]">{psychologist.name}</h3>
              </div>
            </div>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="name" className="sr-only">Name</Label>
                    <Input {...field} id="name" name="name" defaultValue="" aria-invalid={fieldState.invalid} placeholder="Name" />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              
              <div className="flex gap-2">
                <Controller
                  name="phone"
                  control={form.control}
                  render={({ field, fieldState }) => (
                   <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="phone" className="sr-only">Phone</Label>
                      <Input {...field} type="tel" id="phone" name="phone" defaultValue="+380" aria-invalid={fieldState.invalid} autoComplete="tel" className="max-w-[232px]" />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="meetingTime"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <Label htmlFor="meetingTime" className="sr-only">Meeting time</Label>
                      <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="meetingTime" aria-invalid={fieldState.invalid} className="w-full max-w-[232px] data-[size=default]:h-[52px] px-[18px] rounded-[12px] border border-main/10 bg-transparent text-base text-main shadow-none outline-none hover:border-main focus:border-main focus:outline-none focus:ring-0 focus:border-main/10 focus-visible:outline-none [&>svg:last-child]:hidden">
                          <SelectValue placeholder="00:00" />
                          <Clock className="w-5 h-5 size-5 text-main shrink-0" />
                        </SelectTrigger>

                        <SelectContent
                          alignItemWithTrigger={false}
                          align="end"
                          side="bottom"
                          sideOffset={8}
                          collisionAvoidance={{
                            side: "none",
                            align: "shift",
                            fallbackAxisSide: "none",
                          }}
                          className="w-[151px] h-[180px] rounded-[12px] bg-white p-4 shadow-[0_20px_69px_0_rgba(0,0,0,0.07)] border-none no-scrollbar"
                        >
                          <SelectGroup>
                            <SelectLabel className="px-0 pt-0 pb-3 text-base/[1.5] font-medium text-main">
                              Meeting time
                            </SelectLabel>

                            <div className="space-y-1">
                              {TIME_SLOTS.map((slot) => (
                                <SelectItem
                                  key={slot.value}
                                  value={slot.value}
                                  className="justify-center px-0 py-0.5 text-center text-base font-medium text-main/30 hover:text-main focus:bg-transparent focus:text-main data-[state=checked]:text-main data-checked:text-main cursor-pointer transition-colors duration-250 ease-in-out"
                                >
                                  <span className="block w-full text-center">{slot.label}</span>
                                </SelectItem>
                              ))}
                            </div>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                
              </div>

              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="email" className="sr-only">Email</Label>
                    <Input {...field} type="email" id="email" name="email" defaultValue="" aria-invalid={fieldState.invalid} placeholder="Email" />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                     )}
                  </Field>
                )}
              />

              <Controller
                name="comment"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="comment" className="sr-only">Comment</Label>
                    <Textarea {...field} id="comment" aria-invalid={fieldState.invalid} placeholder="Comment" className="h-[116px]" />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              
            </FieldGroup>
            <Button form="appointment-form" type="submit" className="flex justify-center items-center h-[52px] font-normal text-base/[1.25] text-bg-primary bg-button hover:bg-button-hover focus:bg-button-hover rounded-[30px] active:bg-transparent active:border active:border-button-hover active:text-main transition-colors duration-250 ease-in-out">Send</Button>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
}