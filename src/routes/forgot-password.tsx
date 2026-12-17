import {createFileRoute} from '@tanstack/react-router';
import {AccountForm} from '@/components/account-form';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/forgot-password')({head:()=>pageHead('Reset Your Password'),component:Forgot});
function Forgot(){return <AccountForm forgot/>;}
