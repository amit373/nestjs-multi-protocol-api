import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 }, // Ramp up to 50 users over 30s
    { duration: '1m', target: 50 },  // Stay at 50 users for 1 minute
    { duration: '30s', target: 0 },  // Ramp down to 0 users
  ],
};

export default function () {
  // Test creating a student
  const createPayload = JSON.stringify({
    name: `Student ${__VU}-${__ITER}`,
    email: `student-${__VU}-${__ITER}@example.com`,
  });

  const createParams = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const createRes = http.post('http://localhost:3000/students', createPayload, createParams);
  check(createRes, {
    'student created successfully': (r) => r.status === 201,
  });

  // Test getting all students
  const listRes = http.get('http://localhost:3000/students');
  check(listRes, {
    'students retrieved successfully': (r) => r.status === 200,
  });

  sleep(1);
}