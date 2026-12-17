import {createFileRoute} from '@tanstack/react-router';
import {GalleryPage} from '@/components/member-pages';
import {pageHead} from '@/lib/designs';
export const Route=createFileRoute('/gallery')({validateSearch:(s:Record<string,unknown>):{q?:string;category?:string}=>({...(typeof s['q']==='string'?{q:s['q']}:{}),...(typeof s['category']==='string'?{category:s['category']}: {})}),head:()=>pageHead('My Gallery'),component:Gallery});
function Gallery(){const {q='',category='All'}=Route.useSearch();const navigate=Route.useNavigate();return <GalleryPage q={q} category={category} onSearch={q=>navigate({search:prev=>({...prev,q})})} onFilter={category=>navigate({search:prev=>({...prev,category})})}/>;}
