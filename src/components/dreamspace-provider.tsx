import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {useRouter} from '@tanstack/react-router';
import {type User} from '@supabase/supabase-js';
import {supabase} from '@/integrations/supabase/client';
import {type Design} from '@/lib/designs';
import {toast} from 'sonner';
type DreamContext={user:User|null;ready:boolean;saved:Design[];loading:boolean;saveDesign:(d:Design,favourite?:boolean)=>Promise<void>;removeDesign:(d:Design)=>Promise<void>;toggleFavourite:(d:Design)=>Promise<void>};
const Context=createContext<DreamContext|null>(null);
export function DreamSpaceProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const queryClient=useQueryClient();const router=useRouter();
 useEffect(()=>{let active=true;supabase.auth.getSession().then(({data})=>{if(active){setUser(data.session?.user??null);setReady(true);}});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{setUser(session?.user??null);setReady(true);if(event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED'){router.invalidate();if(event!=='SIGNED_OUT')queryClient.invalidateQueries();}});return()=>{active=false;subscription.unsubscribe();};},[queryClient,router]);
 const savedQuery=useQuery({queryKey:['saved-designs',user?.id],enabled:!!user,queryFn:async()=>{const {data,error}=await supabase.from('saved_designs').select('*').order('created_at',{ascending:false});if(error)throw error;return (data??[]).map(d=>({id:d.source_id,title:d.title,style:d.style,room:d.room_type,image:d.image_url,description:d.description,favourite:d.is_favourite,date:d.created_at,selections:d.selections as Record<string,unknown>}));}});
 const save=useMutation({mutationFn:async({d,favourite}:{d:Design;favourite:boolean})=>{if(!user)throw new Error('Please sign in to save your designs.');const {error}=await supabase.from('saved_designs').upsert({user_id:user.id,source_id:d.id,title:d.title,style:d.style,room_type:d.room,image_url:d.image,description:d.description,is_favourite:favourite,is_sample:true,selections:JSON.parse(JSON.stringify(d.selections??{}))},{onConflict:'user_id,source_id'});if(error)throw error;},onSuccess:()=>queryClient.invalidateQueries({queryKey:['saved-designs']})});
 const remove=useMutation({mutationFn:async(d:Design)=>{if(!user)throw new Error('Please sign in.');const {error}=await supabase.from('saved_designs').delete().eq('user_id',user.id).eq('source_id',d.id);if(error)throw error;},onSuccess:()=>queryClient.invalidateQueries({queryKey:['saved-designs']})});
 const favourite=useMutation({mutationFn:async(d:Design)=>{if(!user)throw new Error('Please sign in.');const {error}=await supabase.from('saved_designs').update({is_favourite:!d.favourite}).eq('user_id',user.id).eq('source_id',d.id);if(error)throw error;},onSuccess:()=>queryClient.invalidateQueries({queryKey:['saved-designs']})});
 async function saveDesign(d:Design,favourite=false){try{await save.mutateAsync({d,favourite});toast.success('Saved to your gallery.');}catch(e){toast.error(e instanceof Error?e.message:'Unable to save. Please try again.');}}
 async function removeDesign(d:Design){try{await remove.mutateAsync(d);toast.success('Design removed from your gallery.');}catch{toast.error('Unable to remove the design. Please try again.');}}
 async function toggleFavourite(d:Design){try{await favourite.mutateAsync(d);}catch{toast.error('Unable to update your favourite.');}}
 return <Context.Provider value={{user,ready,saved:user?savedQuery.data??[]:[],loading:savedQuery.isLoading,saveDesign,removeDesign,toggleFavourite}}>{children}{savedQuery.isError&&<div className="data-error" role="alert">Your gallery couldn't load. <button onClick={()=>savedQuery.refetch()}>Try again</button></div>}</Context.Provider>;
}
export function useDreamSpace(){const ctx=useContext(Context);if(!ctx)throw new Error('DreamSpace provider missing');return ctx;}
