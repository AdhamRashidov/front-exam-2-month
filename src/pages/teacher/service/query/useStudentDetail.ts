import { request } from "@/config/request";
import { useQuery } from "@tanstack/react-query";

export const UseStudentDetail = (id: string) => {
	return useQuery({
		queryKey: ["student", id],
		queryFn: async () => {
			const response = await request.get(`/student/my-students/${id}`);
			console.log(response.data);
			return response.data;
		},
		enabled: !!id,
	});
};
