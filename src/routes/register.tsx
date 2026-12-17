import {createFileRoute} from '@tanstack/react-router';
import {AccountForm} from '@/components/account-form';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/register')({head:()=>pageHead('Create an Account'),component:Register});
function Register(){return <AccountForm register/>;}
