import { Metadata } from 'next';
import AdminDashboardClient from '../../../components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Admin Dashboard | SKP Downconvert',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
