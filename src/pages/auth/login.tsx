import { Button } from "@/components/ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PasswordInput } from "@/components/ui/password-input";
import { useLogin } from "./service/useLogin";
import { Spinner } from "@/components/ui/spinner";
import Cookie from "js-cookie";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { IErrorResponse } from "./types";
import { ThemeToggle } from "@/components/themeToggle";

const formSchema = z.object({
  username: z
    .string()
    .min(2, "Kamida 2 ta harf bo'lishi kerak")
    .max(50, "Maximal 50 ta harfdan oshmasligi kerak")
    .regex(/^[a-zA-Z0-9_]+$/, "Faqat harf, raqam va _ ishlatish mumkin"),
  password: z
    .string()
    .min(8, "Uzunlik: Kamida 8 ta belgi bo'lishi kerak")
    .superRefine((val, ctx) => {
      if (!/[A-Z]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Katta harf: Kamida 1 ta katta harf (A-Z) bo'lishi kerak",
        });
      }
      if (!/[a-z]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Kichik harf: Kamida 1 ta kichik harf (a-z) bo'lishi kerak",
        });
      }
      if (!/[0-9]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Raqam: Kamida 1 ta raqam (0-9) bo'lishi kerak",
        });
      }
      const specialCharsRegex = /[!@#$%^&*()_+}{":?><,.\/]/;
      if (!specialCharsRegex.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "Maxsus belgi: Kamida 1 ta maxsus belgi (!@#$%...) bo'lishi kerak",
        });
      }
    }),
  role: z.string().min(2).max(50),
});

export const Login = () => {
  const navigate = useNavigate();
  const cookieToken = Cookie.get("token");
  const cookierole = Cookie.get("role");
  if (cookieToken && cookierole == "teacher") navigate("/app/teacher");
  else if (cookieToken && cookierole == "admin") navigate("/app/admin");
  const { mutate, isPending } = useLogin();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "Adham_Rashidov",
      password: "Adham123!",
      role: "Teacher",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    mutate(data, {
      onSuccess: (res) => {
        Cookie.set("token", res.data.token);
        Cookie.set("role", res.data.user.role.toLowerCase());
        Cookie.set("userId", res.data.user.id);
        toast.success(res.message.uz, {
          position: "top-center",
          style: {
            color: "green",
          },
        });

        navigate(`/app/${res.data.user.role.toLowerCase()}`);
      },
      onError: (error: IErrorResponse) => {
        console.log(error);

        const errorMessage =
          error?.response?.data?.message || "Xatolik yuz berdi";

        toast.error(errorMessage, {
          position: "top-center",
          style: {
            color: "#FF0000",
          },
        });
      },
    });
  };

  return (
    <div className="fixed bg-secondary inset-0 flex items-center justify-center">
      <div className="absolute right-5 top-5 cursor-pointer flex justify-center items-center gap-5">
        <ThemeToggle variant={"link"} />
        <Button variant={"outline"}>Sign up</Button>
      </div>
      <div className="w-[500px] bg-card shadow-lg rounded-lg p-6 border border-primary/50">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-[30px]"
          >
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem className="text-chart-4">
                  <FormLabel className="text-[18px] text-chart-3">
                    Role
                  </FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="w-full p-5 bg-card">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="shadow-xl text-primary">
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Teacher">Teacher</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[18px] text-chart-3">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="p-5 bg-card text-chart-4"
                      placeholder="shadcn"
                      {...field}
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
                  <FormLabel className="text-[18px] text-chart-3">
                    Password
                  </FormLabel>
                  <FormControl>
                    <PasswordInput
                      className="p-5 bg-card text-chart-4"
                      placeholder="1234"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              className="w-full text-2xl h-[50px]"
              size={"lg"}
              type="submit"
            >
              {isPending ? <Spinner /> : ""} Submit
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};
