import type {Metadata} from 'next';
import './globals.css';
import './refined.css';
export const metadata:Metadata={metadataBase:new URL('https://chronicle-step-into-history.kj9qxdz9s7.chatgpt.site'),title:'Chronicle — Step into history. Face the choices.',description:'An animated historical adventure in development. Explore cities, face meaningful choices and discover what really happened. Join the first playtest.',openGraph:{title:'History happened. Now step inside.',description:'Animated stories. Historical choices. A different way to discover the past.',images:[{url:'/assets/cairo.png',width:1672,height:941}]},icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
