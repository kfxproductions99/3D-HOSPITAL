import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

const L = (f: () => Promise<{ default: React.ComponentType }>) => lazy(f)
const Home = L(() => import('@/pages/Home'))
const Services = L(() => import('@/pages/Services'))
const ServiceDetail = L(() => import('@/pages/ServiceDetail'))
const Doctors = L(() => import('@/pages/Doctors'))
const DoctorDetail = L(() => import('@/pages/DoctorDetail'))
const BodyExplorer = L(() => import('@/pages/BodyExplorer'))
const MedicalProcedures = L(() => import('@/pages/MedicalProcedures'))
const ProcedureDetail = L(() => import('@/pages/ProcedureDetail'))
const MedicalCheckup = L(() => import('@/pages/MedicalCheckup'))
const Appointment = L(() => import('@/pages/Appointment'))
const NotFound = L(() => import('@/pages/NotFound'))

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/services', element: <Services /> },
      { path: '/services/:slug', element: <ServiceDetail /> },
      { path: '/doctors', element: <Doctors /> },
      { path: '/doctors/:id', element: <DoctorDetail /> },
      { path: '/body-explorer', element: <BodyExplorer /> },
      { path: '/medical-procedures', element: <MedicalProcedures /> },
      { path: '/medical-procedures/:slug', element: <ProcedureDetail /> },
      { path: '/medical-checkup', element: <MedicalCheckup /> },
      { path: '/appointment', element: <Appointment /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
