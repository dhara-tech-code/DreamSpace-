import {createFileRoute} from '@tanstack/react-router';
import {ProfilePage} from '@/components/member-pages';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/profile')({head:()=>pageHead('Your Profile'),component:ProfilePage});
