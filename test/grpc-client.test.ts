#!/usr/bin/env node

/**
 * gRPC Test Client
 *
 * This script demonstrates how to connect to and test the gRPC service.
 * Run this script to verify gRPC functionality.
 */

import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { join } from 'path';

// Load proto file
const PROTO_PATH = join(__dirname, '../proto/student.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const studentProto = grpc.loadPackageDefinition(packageDefinition) as any;

// Create gRPC client
const client = new studentProto.student.StudentService(
  'localhost:50051',
  grpc.credentials.createInsecure(),
);

// Test functions
async function testCreateStudent() {
  return new Promise((resolve, reject) => {
    const request = {
      name: 'Test Student',
      email: 'test.student@example.com',
    };

    client.CreateStudent(request, (error: any, response: any) => {
      if (error) {
        reject(error);
      } else {
        console.log('✅ CreateStudent Response:', response.student);
        resolve(response.student);
      }
    });
  });
}

async function testGetAllStudents() {
  return new Promise((resolve, reject) => {
    const request = {};

    client.GetAllStudents(request, (error: any, response: any) => {
      if (error) {
        reject(error);
      } else {
        console.log('✅ GetAllStudents Response:', response.students);
        resolve(response.students);
      }
    });
  });
}

async function testGetStudent(id: string) {
  return new Promise((resolve, reject) => {
    const request = { id };

    client.GetStudent(request, (error: any, response: any) => {
      if (error) {
        reject(error);
      } else {
        console.log('✅ GetStudent Response:', response.student);
        resolve(response.student);
      }
    });
  });
}

async function runTests() {
  try {
    console.log('🚀 Starting gRPC Client Tests...\n');

    // Test creating a student
    const student = (await testCreateStudent()) as any;

    // Test getting a specific student
    await testGetStudent(student.id);

    // Test getting all students
    await testGetAllStudents();

    console.log('\n🎉 All gRPC tests passed!');
  } catch (error) {
    console.error('❌ gRPC Test Failed:', error);
    process.exit(1);
  }
}

// Run tests if script is executed directly
if (require.main === module) {
  runTests();
}

export { client, testCreateStudent, testGetAllStudents, testGetStudent };
