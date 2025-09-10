export interface GetTasksFilterDto {
  status?: 'OPEN' | 'IN_PROGRESS' | 'DONE';
  search?: string;
}
