import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 },
    { duration: '1m', target: 50 },
    { duration: '30s', target: 0 },
  ],
};

export default function () {
  // Test creating a student via GraphQL
  const createQuery = `
    mutation {
      createStudent(input: {
        name: "Student ${__VU}-${__ITER}"
        email: "student-${__VU}-${__ITER}@example.com"
      }) {
        id
        name
        email
      }
    }
  `;

  const createPayload = JSON.stringify({
    query: createQuery,
  });

  const createParams = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const createRes = http.post('http://localhost:3000/graphql', createPayload, createParams);
  check(createRes, {
    'student created successfully': (r) => r.status === 200,
  });

  // Test getting all students via GraphQL
  const listQuery = `
    query {
      students {
        id
        name
        email
      }
    }
  `;

  const listPayload = JSON.stringify({
    query: listQuery,
  });

  const listRes = http.post('http://localhost:3000/graphql', listPayload, createParams);
  check(listRes, {
    'students retrieved successfully': (r) => r.status === 200,
  });

  sleep(1);
}