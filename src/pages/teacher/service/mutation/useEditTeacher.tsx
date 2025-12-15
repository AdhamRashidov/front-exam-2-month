import { useMutation } from "@tanstack/react-query";
import type { IEditProfile } from "@/pages/admin/type";
import { request } from "@/config/request";

export const useEditTeacher = () => {
  return useMutation({
    mutationFn: (data: object) =>
      request
        .patch<IEditProfile>(`/teacher/details`, data)
        .then((res) => res.data),
  });
};
