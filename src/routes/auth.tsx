import {createFileRoute} from '@tanstack/react-router';
import {AccountForm} from '@/components/account-form';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/auth')({head:()=>pageHead('Welcome Back'),component:Auth});
function Auth(){return <AccountForm/>;}
