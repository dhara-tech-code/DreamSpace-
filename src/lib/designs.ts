import bedroom from '@/assets/bedroom.asset.json';
import living from '@/assets/living.asset.json';
import kitchen from '@/assets/kitchen.asset.json';
import dining from '@/assets/dining.asset.json';
export const images = { bedroom: bedroom.url, living: living.url, kitchen: kitchen.url, dining: dining.url };
export type Design = { id: string; title: string; style: string; room: string; image: string; description: string; favourite?: boolean; date?: string; selections?: Record<string, unknown> };
export const styles = ['Modern', 'Minimalist', 'Luxury', 'Scandinavian', 'Traditional', 'Vintage', 'Industrial', 'Bohemian'];
export const rooms = ['Bedroom', 'Living Room', 'Kitchen', 'Bathroom', 'Office', 'Dining Room'];
export const palettes = ['Lavender Dream', 'Ocean Blue', 'Warm Beige', 'Rose Pink', 'Forest Green', 'Elegant Black & Gold'];
export const designs: Design[] = [
 { id: 'serene-bedroom', title: 'The Serene Sanctuary', style: 'Modern', room: 'Bedroom', image: images.bedroom, description: 'Soft textures, sunlit corners, and a little room to dream.' },
 { id: 'scandi-living', title: 'A Little Nordic Soul', style: 'Scandinavian', room: 'Living Room', image: images.living, description: 'Natural oak and sculptural shapes meet effortless comfort.' },
 { id: 'warm-kitchen', title: 'Made for Slow Mornings', style: 'Minimalist', room: 'Kitchen', image: images.kitchen, description: 'A warm, welcoming kitchen where simplicity feels special.' },
 { id: 'luxury-dining', title: 'An Evening to Remember', style: 'Luxury', room: 'Dining Room', image: images.dining, description: 'Rich walnut, golden details, and beautifully intimate lighting.' },
 { id: 'traditional-living', title: 'Timeless Comfort', style: 'Traditional', room: 'Living Room', image: images.living, description: 'An inspiration concept for a home full of warmth and character.' },
 { id: 'vintage-bedroom', title: 'Yesterday, Reimagined', style: 'Vintage', room: 'Bedroom', image: images.bedroom, description: 'An inspiration concept with an appreciation for collected details.' },
 { id: 'industrial-kitchen', title: 'The Urban Retreat', style: 'Industrial', room: 'Kitchen', image: images.kitchen, description: 'Explore a kitchen concept with a practical, architectural spirit.' },
 { id: 'bohemian-living', title: 'A Free-Spirited Home', style: 'Bohemian', room: 'Living Room', image: images.living, description: 'An inspiration concept for expressive, laid-back living.' },
];
export function filterDesigns(items: Design[], query = '', category = 'All') {
 const q = query.trim().toLowerCase();
 return items.filter(d => (category === 'All' || category === 'Favourites' && d.favourite || d.style === category || d.room === category) && `${d.title} ${d.style} ${d.room} ${d.description}`.toLowerCase().includes(q));
}
export function sampleForRoom(room: string, variant: number): Design {
 const candidates = designs.filter(d => d.room === room);
 return candidates[variant % candidates.length] ?? designs[variant % designs.length] ?? designs[0]!;
}
export function accountValidation(name: string, email: string, password: string, confirmation: string, register: boolean) {
 if (register && name.trim().length < 2) return 'Please enter your full name.';
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address.';
 if (password.length < 8) return 'Use a password with at least 8 characters.';
 if (register && password !== confirmation) return 'Your passwords do not match.';
 return '';
}
export function pageHead(title: string, description = 'Imagine it. Design it. Make it yours. Discover beautiful interiors and create your dream space.') {
 return { meta: [{title: `${title} | DreamSpace AI`}, {name:'description',content:description}, {property:'og:title',content:`${title} | DreamSpace AI`}, {property:'og:description',content:description}, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'}] };
}
export async function downloadDesign(design: Design) {
 const response = await fetch(design.image);
 if (!response.ok) throw new Error('The image could not be downloaded. Please try again.');
 const blob = await response.blob();
 const url = URL.createObjectURL(blob);
 const a = document.createElement('a'); a.href = url; a.download = `${design.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.png`; document.body.appendChild(a); a.click(); a.remove();
 setTimeout(() => URL.revokeObjectURL(url), 30000);
}
