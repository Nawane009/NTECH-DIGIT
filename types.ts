import React from 'react';

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Course {
  id: number;
  title: string;
  duration: string;
  level: string;
  image: string;
  description: string;
}