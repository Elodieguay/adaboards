import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

export const passwordValidation = new RegExp(
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
);
export type FormSchemaTypeSignIn = z.infer<typeof formSchema>;
export const formSchema = z.object({
  email: z.email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters." })
    .regex(passwordValidation, {
      message:
        "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character.",
    }),
});

export type SignInFormProps = {
  onSubmit: (data: FormSchemaTypeSignIn) => void;
  form: UseFormReturn<FormSchemaTypeSignIn>;
};
const SignInForm = ({ onSubmit, form }: SignInFormProps) => {
  const { t } = useTranslation("common", { keyPrefix: "Auth" });
<<<<<<< Updated upstream

  const onSubmitForm = (values: FormSchemaTypeSignIn): void => {
    console.log(values);
    onSubmit({
=======
  const { mutateAsync: payload } = useSignIn();
  
  const form = useForm<FormSchemaTypeSignIn>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        email: "",
        password: "",
      },
      mode: "onChange",
    });
  
    const onSubmitForm = (values: FormSchemaTypeSignIn): void => {
    payload({
>>>>>>> Stashed changes
      email: values.email,
      password: values.password,
    });
  };
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmitForm)}
        className="space-y-8 w-full"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-light text-xl font-medium">
                Email
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="ada@adatechschool.fr"
                  {...field}
                  className="py-6 text-light"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-light text-xl font-medium">
                Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="*******"
                  {...field}
                  className="py-6 text-light"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full text-lg md:text-xl p-6">
          {t("buttonSignUp")}
        </Button>
      </form>
    </Form>
  );
};

export default SignInForm;