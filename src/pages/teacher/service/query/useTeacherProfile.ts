import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";
import type { ITeacherProfile } from "../../../admin/type";

export const useTeacherProfile = (id: string) => {
	return useQuery({
		queryKey: ["teacher", id],
		queryFn: () =>
			request
				.get<ITeacherProfile>(`/teacher/details`)
				.then((res) => res.data),
	});
};