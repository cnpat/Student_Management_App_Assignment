import type { Student } from '../types';

export const sampleStudents: Student[] = [
    {
    id: 's1',
    name: 'Chintan Patel',
    gender: 'Male',
    dob: '2003-08-16',
    admissionYear: 2022,
    course: 'Computer Science',
    address: { street: '15 Sunrise Avenue', city: 'Shirpur', state: 'Maharashtra', postalCode: '425405' },
    phone: '9876501234',
    email: 'cnpatel003@gmail.com',
  },
  {
    id: 's2',
    name: 'Manoj Patel',
    gender: 'Male',
    dob: '2003-05-10',
    admissionYear: 2022,
    course: 'Computer Science',
    address: { street: '14 Sunrise Avenue', city: 'Shirpur', state: 'Maharashtra', postalCode: '425405' },
    phone: '9876501234',
    email: 'manoj@gmail.com',
  },
  {
    id: 's3',
    name: 'Narendra Patel',
    gender: 'Male',
    dob: '2002-08-21',
    admissionYear: 2021,
    course: 'Business Management',
    address: { street: '15 Sunrise Avenue', city: 'Shirpur', state: 'Maharashtra', postalCode: '425405' },    phone: '9123467890',
    email: 'narendra@gmail.com',
  },
];
