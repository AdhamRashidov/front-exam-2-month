import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";
import type { IResponse } from "@/pages/admin/type";
import Cookies from "js-cookie";

interface GroupList {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	name: string;
	startTime: string | null;
	endTime: string | null;
	durationInMonths: number | null;
	students: {}[];
	teacher: {
		id: string;
		isActive: boolean;
		isDeleted: boolean;
		createdAt: string;
		updatedAt: string;
		name: string;
		username: string;
		role: string;
		avatarUrl: string;
		specifications: [];
	};
}

export const useTeacherGroupList = () => {
	const teacherId = Cookies.get("userId");

	return useQuery({
		queryKey: ["teacher-groups", teacherId],
		queryFn: () =>
			request
				.get<IResponse<GroupList>>('/group/my-groups')
				.then((res) => res.data),
		enabled: !!teacherId,
	});
};