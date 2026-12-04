import { Outlet } from 'react-router-dom'; import { Banner } from '../components/UI';
export default function PublicLayout(){return <div className="public-layout"><Banner/><main className="auth-wrap"><Outlet/></main><footer className="auth-foot">A calmer way to get work done.</footer></div>}
