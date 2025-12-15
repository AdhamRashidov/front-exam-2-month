import { useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "@/config/request";
import { isAxiosError } from "axios";

type EvaluateData = {
	grade: number;
	behavior: string;
};

export const UseEvaluteStudent = (id: string) => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (data: EvaluateData) => {

			try {
				const response = await request.patch(`/student/evaluate/${id}`, data);
				return response.data;
			} catch (err: unknown) {
				if (err instanceof Error) {
					console.error("Standart xato:", err.message);
				} else if (isAxiosError(err)) {
					console.error("Axios xatosi:", err.response?.data);
				}
				throw err;
			}
		},

		onSuccess: (data) => {
			console.log(data);
			queryClient.invalidateQueries({
				queryKey: ["student", id]
			})
		},

		onError: (err) => {
			console.log(err);
		}
	})
}