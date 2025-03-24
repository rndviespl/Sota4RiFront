

export interface IWorker {
    workerId: number;
    positionId: number;
    surname: string;
    name: string;
    patronymic: string;
    startDate: Date;
    endDate?: Date;
    officeId: number;
}
