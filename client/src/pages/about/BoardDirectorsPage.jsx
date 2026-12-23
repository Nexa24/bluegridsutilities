import React from 'react';
import { Navigate } from 'react-router-dom';

export default function BoardDirectorsPage() {
  return <Navigate replace to="/about#leadership" />;
}
