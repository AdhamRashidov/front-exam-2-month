export interface LoginT {
  username: string;
  password: string;
  role: string;
}

export interface LoginResponse {
  data: {
    token: string;
    user: {
      createdAt: string;
      fullName: string;
      id: string;
      role: string;
      updatedAt: string;
      username: string;
    };
  };
  message: {
    en: string;
    ru: string;
    uz: string;
  };
}

export interface IErrorResponse {
	response: {
		data: {
			statusCode?: number;
			timestamp?: string;
			path?: string;
			method?: string;
			error?: string;
			message: string;
		};
	};
	message?: string;
	code?: string;
	name?: string;
}
