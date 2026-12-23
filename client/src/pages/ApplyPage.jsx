import React from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { findLocalVacancy } from '../data/vacancies';

export default function ApplyPage() {
  const [params] = useSearchParams();
  const role = findLocalVacancy(params.get('role') || params.get('slug') || params.get('roleSlug'));
  return <Navigate replace to={role ? '/careers/jobs/' + role.slug : '/careers/jobs'} />;
}
