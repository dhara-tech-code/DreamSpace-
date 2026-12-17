import {createFileRoute} from '@tanstack/react-router';
import {AccountForm} from '@/components/account-form';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/reset-password')({head:()=>pageHead('Set a New Password'),component:Reset});
function Reset(){return <AccountForm reset/>;}
