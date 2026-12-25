export interface CreateMyCatDto {
  userId: number;
  name: string;
  breed?: string | null;
  gender?: string | null;
  ageMonths?: number | null;
  weightKg?: number | null;
  notes?: string | null;
  image?: string | null;
}

export interface UpdateMyCatDto {
  name?: string;
  breed?: string | null;
  gender?: string | null;
  ageMonths?: number | null;
  weightKg?: number | null;
  notes?: string | null;
  image?: string | null;
}
