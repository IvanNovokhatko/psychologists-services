import type { Psychologist } from "@/types/psychologist";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogOverlay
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
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"


// import { Dialog } from '@base-ui/react/dialog';
// import { useState } from "react";

// const phoneRegex = /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/;

// const formSchema = z.object({
//   name: z
//     .string()
//     .min(2, "Name must be at least 2 characters.")
//     .max(16, "Namme must be at most 16 characters."),
//   phone: z
//     .string()
//     .min(9, "Phone number is too short.")
//     .max(13, "Phone number is too long.")
//     .regex(phoneRegex, "Invalid phone number format."),
//   meetingTime: z.string().time({ message: "Please select a valid time." }),
//   email: z
//     .string()
//     .trim()
//     .min(1, "Email is required.")
//     .email("Enter a valid email address."),
//   comment: z
//     .string()
//     .optional()
// })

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


  // const [open, setOpen] = useState(false);

  // const form = useForm<z.infer<typeof formSchema>>({
  //   resolver: zodResolver(formSchema),
  //   mode: "onChange",
  //   defaultValues: {
  //     name: "",
  //     phone: "",
  //     meetingTime: "00:00",
  //     email: "",
  //     comment: "",
  //   },
  // })

  // function onSubmit(data: z.infer<typeof formSchema>) {
  //   console.log(data)
  // }

  return (
    <>
      <Dialog>
        <form>
          <DialogTrigger render={<Button variant="default" className="mt-10 py-[14px] px-8 w-full max-w-[227px] h-12 leading-[1.25] tracking-tight text-bg-primary bg-button hover:bg-button-hover hover:text-bg-primary focus:bg-button-hover focus:text-bg-primary focus:outline-none active:bg-transparent active:border active:border-button-hover active:text-main transmition-background duration-250 ease-in-out rounded-[30px]">Make an appointment</Button>} />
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
              <Field>
                <Label htmlFor="name" className="sr-only">Name</Label>
                <Input id="name" name="name" defaultValue="" placeholder="Name" />
              </Field>
              <div className="flex gap-2">
                <Field>
                  <Label htmlFor="phone" className="sr-only">Phone</Label>
                  <Input type="tel" id="phone" name="phone" defaultValue="+380" autoComplete="tel" className="max-w-[232px]" />
                </Field>

                <Select>
                  <SelectTrigger className="w-full max-w-[232px] data-[size=default]:h-[52px] px-[18px] rounded-[12px] border border-main/10 bg-transparent text-base text-main shadow-none outline-none hover:border-main focus:border-main focus:outline-none focus:ring-0 focus:border-main/10 focus-visible:outline-none [&>svg:last-child]:hidden">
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
              </div>

              <Field>
                <Label htmlFor="email" className="sr-only">Email</Label>
                <Input type="email" id="email" name="email" defaultValue="" placeholder="Email" />
              </Field>

              <Field>
                  <Label htmlFor="comment" className="sr-only">Comment</Label>
                  <Textarea id="comment" placeholder="Comment" className="h-[116px]" />
              </Field>
              
            </FieldGroup>
            <Button type="submit" className="flex justify-center items-center h-[52px] font-normal text-base/[1.25] text-bg-primary bg-button hover:bg-button-hover focus:bg-button-hover rounded-[30px] transition-colors duration-250 ease-in-out">Send</Button>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
}

// Add dialog and the UI part of the form (shadcn)
// Add the logic (submit and so on)
// Add the validation using react form hook