


export interface SuccessResponse<T> {
  success: true;
  message: string;
  data: T;

  timestamp: string;
}

export interface ErrorResponse {
  success: false;
  message: string;
  errorCode?: string;
  timestamp: string;
}


export interface PaginatedResponse<T> {
  success: true;
  message: string;
  data: T[];
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
    timestamp: string;
}