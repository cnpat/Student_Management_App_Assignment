export type Gender = 'Male' | 'Female' | 'Other';

export type Address = {
  street: string;
  city: string;
  state: string;
  postalCode: string;
};

export type Student = {
  id: string;
  name: string;
  gender: Gender;
  dob: string;
  admissionYear: number;
  course: string;
  address: Address;
  phone: string;
  email: string;
};

export type StudentFormValues = Omit<Student, 'id'>;
