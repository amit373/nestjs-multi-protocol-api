#!/usr/bin/env node

/**
 * WebSocket Test Client
 *
 * This script demonstrates how to connect to and test the WebSocket service.
 * Run this script to verify WebSocket functionality.
 */

import io from 'socket.io-client';
import type { Socket } from 'socket.io-client';

// Connect to WebSocket server
const socket = io('http://localhost:3000');

// Handle connection
socket.on('connect', () => {
  console.log('✅ Connected to WebSocket server with ID:', socket.id);

  // Test creating a student
  socket.emit('createStudent', {
    name: 'WebSocket Student',
    email: 'websocket.student@example.com',
  });

  // Test enrolling a student (you'll need a valid student and course ID)
  // socket.emit('enrollStudent', {
  //   studentId: 'valid-student-id',
  //   courseId: 'valid-course-id',
  // });
});

// Handle student creation success
socket.on('studentCreatedSuccess', (student) => {
  console.log('✅ Student Created:', student);
});

// Handle student creation error
socket.on('studentCreatedError', (error) => {
  console.error('❌ Student Creation Error:', error);
});

// Handle student enrollment success
socket.on('studentEnrolledSuccess', (student) => {
  console.log('✅ Student Enrolled:', student);
});

// Handle student enrollment error
socket.on('studentEnrolledError', (error) => {
  console.error('❌ Student Enrollment Error:', error);
});

// Handle real-time student creation events
socket.on('studentCreated', (student) => {
  console.log('📢 Real-time Student Created:', student);
});

// Handle real-time student enrollment events
socket.on('studentEnrolled', (data) => {
  console.log('📢 Real-time Student Enrolled:', data);
});

// Handle disconnect
socket.on('disconnect', () => {
  console.log('❌ Disconnected from WebSocket server');
});

// Handle connection error
socket.on('connect_error', (error) => {
  console.error('❌ WebSocket Connection Error:', error);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down WebSocket client...');
  socket.disconnect();
  process.exit(0);
});

console.log('🚀 WebSocket Client Started - Waiting for events...');
