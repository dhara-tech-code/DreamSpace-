import {createFileRoute} from '@tanstack/react-router';
import {DashboardPage} from '@/components/member-pages';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/dashboard')({head:()=>pageHead('Your Dashboard'),component:DashboardPage});
