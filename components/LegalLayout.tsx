import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Pg from './Pg';
export default function LegalLayout({title,children}:{title:string;children:React.ReactNode}){
 return <Pg p="legal"><SiteHeader/><main className="legal-page"><article className="legal-content"><h1>{title}</h1>{children}</article></main><SiteFooter/></Pg>
}
