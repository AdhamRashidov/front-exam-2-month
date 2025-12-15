import { useQuery } from "@tanstack/react-query";
import { request } from "@/config/request";

export const useGroupDetail = (id: string) => {
	return useQuery({
		queryKey: ["group", id],
		queryFn: async () => {
			const response = await request.get(`/group/for-teacher/${id}`);
			return response.data;
		},
		enabled: !!id,
	});
};
