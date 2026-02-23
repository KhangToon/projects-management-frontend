export enum ProjectStatus {
    NotStarted = 0,
    InProgress = 1,
    Completed = 2,
}

export interface ProjectDto {
    id: string;
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    status: ProjectStatus;
    creationTime: string;
}

export interface CreateUpdateProjectDto {
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    status: ProjectStatus;
}

export interface PagedResultDto<T> {
    totalCount: number;
    items: T[];
}
