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
import { Spinner } from "@/components/ui/spinner";

import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { useEditTeacher } from "../service/mutation/useEditTeacher";
import type { ITeacherProfile } from "@/pages/admin/type";

const profileSchema = z.object({
  name: z.string().min(2, "Name kamida 2 ta belgi"),
  username: z.string().min(2, "Username kamida 6 ta belgi"),
});

interface Props {
  teacherId: string;
  defaultValueData?: ITeacherProfile;
}

export const TeacherProfileForm = ({ teacherId, defaultValueData }: Props) => {
  const { mutate, isPending } = useEditTeacher();
  const client = useQueryClient();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: defaultValueData?.data?.name || "",
      username: defaultValueData?.data?.username || "",
    },
  });

  const onSubmit = (data: z.infer<typeof profileSchema>) => {
    mutate(
      {
        name: data.name,
        username: data.username,
      },
      {
        onSuccess: (res) => {
          toast.success(res.message?.uz || "Profil yangilandi", {
            position: "bottom-right",
            style: {
              color: "green",
            },
          });

          client.invalidateQueries({
            queryKey: ["teacher", teacherId],
          });
        },
        onError: () => {
          toast.error("Xatolik yuz berdi", {
            position: "bottom-right",
            style: {
              color: "red",
            },
          });
        },
      }
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 mt-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="block text-[20px] ml-2">Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Name"
                  className="text-muted-foreground p-5"
                  {...field}
                />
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
              <FormLabel className="block text-[20px] ml-2">Username</FormLabel>
              <FormControl>
                <Input
                  placeholder="Username"
                  className="text-muted-foreground p-5"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full text-[25px] p-7" size={"lg"} variant={"secondary"} type="submit">
          {isPending ? <Spinner /> : "Save changes"}
        </Button>
      </form>
    </Form>
  );
};
