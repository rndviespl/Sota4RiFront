export interface IWorkShift {
    workShiftId: number;
    workerId: number;
    startShift?: Date;
    endShift?: Date;
    descriptionManualEntry?: string;
    scheduledStartShift: Date;
    scheduledEndShift: Date;
    isCompleted: boolean;
    isStarted: boolean;
  }
