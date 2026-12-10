import type { Psychologist } from "@/types/psychologist";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

const phoneRegex = /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/;

const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 5 characters.")
    .max(16, "Namme must be at most 32 characters."),
  phone: z
    .string()
    .min(9, "Phone number is too short.")
    .max(9, "Phone number is too long.")
    .regex(phoneRegex, "Invalid phone number format."),
  meetingTime: z.string().time({ message: "Please select a valid time." }),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  comment: z
    .string()
    .optional
})

interface AppointmentFormProps {
  psychologist: Psychologist;
};

export default function AppointmentForm({ psychologist }: AppointmentFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      phone: "",
      meetingTime: "00:00",
      comment: "",
    },
  })

  function onSubmit(data: z.infer<typeof formSchema>) {
    console.log(data)
  }

  return (
    <>
      <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* ... */}
      {/* Build the form here */}
      {/* ... */}
      </form>
    </>
  );
}