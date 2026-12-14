import { GetWorkResponse } from './get-work.response';

export class WorksPageResponse {
  items: GetWorkResponse[];
  // Number of works matching the filter, on all pages
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
