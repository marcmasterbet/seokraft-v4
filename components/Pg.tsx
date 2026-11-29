/** Enveloppe de page : sert uniquement à cibler les styles de chaque page (app/refonte.css). */
export default function Pg({p,k,children}:{p:string;k?:string;children:React.ReactNode}){
 return <div id="app" data-p={p} data-k={k??p} style={{display:'contents'}}>{children}</div>;
}
