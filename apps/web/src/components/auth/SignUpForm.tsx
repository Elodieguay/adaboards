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

export type FormSchemaTypeSignUp = z.infer<typeof formSchema>;

export const formSchema = z.object({
  fullname: z.string().min(2, { message: "Fullname must be at least 2 characters." }),
  email: z.email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters." })
    .regex(passwordValidation,{ message: "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character." }),
});

export type SignUpFormProps = {
  onSubmit: (data: FormSchemaTypeSignUp) => void;
  form: UseFormReturn<FormSchemaTypeSignUp>;
};


const SignUpForm = ({onSubmit, form}: SignUpFormProps) => {
  
  const { t } = useTranslation("common", { keyPrefix: "Auth" });

<<<<<<< Updated upstream
  const onSubmitForm = (values: FormSchemaTypeSignUp):void => {
    console.log(values);
    onSubmit({
=======
  const onSubmitForm = (values: FormSchemaTypeSignUp): void => {
    payload({
>>>>>>> Stashed changes
      fullname: values.fullname,
      email: values.email,
      password: values.password
    })

  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmitForm)} className="space-y-8 w-full">
        <FormField
          control={form.control}
          name="fullname"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-light text-xl font-medium">
                Fullname
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Ada Lovelace"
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
          {t("buttonSignIn")}{" "}
        </Button>
      </form>
    </Form>
  );
};

export default SignUpForm;