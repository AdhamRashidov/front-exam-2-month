import { request } from "@/config/request";
import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";

export const useLogout = () => {
	return useMutation({
		mutationFn: async () => {
			const role = Cookies.get("role");

			if (!role) {
				throw new Error("Role topilmadi");
			}

			const endpoint = `/${role}/signout`;
			return request.post(endpoint);
		}
	})
}