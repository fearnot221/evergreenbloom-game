import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import {
  ArrowUpRightIcon,
  ChartBarIcon,
  IdentificationBadgeIcon,
  InfoIcon,
  MapTrifoldIcon,
  SealCheckIcon,
  WifiSlashIcon,
} from '../components/icons';
import { Cloud, StarMark } from '../components/motifs';
import { websiteHref } from '../data/deployment';
import { poster } from '../data/poster-copy';
import { useAccount } from '../game/api';
import { useOnline } from './use-online';
import { useRouteFocus } from './use-route-focus';

export default function App() {
  useRouteFocus();
  const online = useOnline();
  const staff = useAccount().data?.user.role === 'staff';
  return (
    <div className="app">
      <a className="skip-link" href="#route-content">
        跳至主要內容
      </a>
      <header className="app-header">
        <Link className="brand" to="/" aria-label="松櫻祭 集章冊">
          <img className="brand-emblem" src="/icons/logo.png" alt="" width={40} height={40} />
          <span className="display brand-word">{poster.wordmark}</span>
        </Link>
        <nav aria-label="遊戲導覽" className="app-nav">
          <NavLink to="/" end>
            <SealCheckIcon size={20} aria-hidden="true" />
            集章冊
          </NavLink>
          <NavLink to="/map">
            <MapTrifoldIcon size={20} aria-hidden="true" />
            集章地圖
          </NavLink>
          <NavLink to="/play">
            <InfoIcon size={20} aria-hidden="true" />
            遊戲玩法
          </NavLink>
          {/* Staff only; staff sign in from the stamp book or at /staff directly. */}
          {staff && (
            <NavLink to="/staff">
              <IdentificationBadgeIcon size={20} aria-hidden="true" />
              工作人員
            </NavLink>
          )}
          {staff && (
            <NavLink to="/stats">
              <ChartBarIcon size={20} aria-hidden="true" />
              活動數據
            </NavLink>
          )}
          <a href={websiteHref()}>
            <ArrowUpRightIcon size={20} aria-hidden="true" />
            活動官網
          </a>
        </nav>
      </header>
      <p className="offline-pill" role="status">
        {!online && (
          <>
            <WifiSlashIcon size={16} aria-hidden="true" />
            離線中 · 集章與登入需連線
          </>
        )}
      </p>
      <Outlet />
      {/* One scroll position per page, not per query: picking a spot on the map or a QR
          claim changes only ?spot=…, and must not jump to an old position. */}
      <ScrollRestoration getKey={(location) => location.pathname} />
      <footer className="app-footer" aria-hidden="true">
        <div className="footer-art" aria-hidden="true">
          <Cloud tone="light" shape="tall" className="footer-cloud footer-cloud-1" />
          <Cloud tone="pink" shape="wide" className="footer-cloud footer-cloud-2" />
          <Cloud tone="light" shape="low" className="footer-cloud footer-cloud-3" />
          <StarMark className="footer-star" />
        </div>
        {/* The night-sky ground the clouds rise from; on phones it sits behind the tab bar. */}
        <div className="footer-body" />
      </footer>
    </div>
  );
}
