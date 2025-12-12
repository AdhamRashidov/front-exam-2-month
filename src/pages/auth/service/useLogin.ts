import { useMutation } from "@tanstack/react-query";
import { request } from "@/config/request";
import type { LoginResponse, LoginT, IErrorResponse } from "../types";

export const useLogin = () => {
	return useMutation<LoginResponse, IErrorResponse, LoginT>({
		mutationFn: (data: LoginT) =>
			request
				.post<LoginResponse>("/auth/signin", data, {
					withCredentials: true,
				})
				.then((res) => res.data),
	});
};
