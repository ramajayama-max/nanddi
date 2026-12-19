import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MuthayammalPage } from './pages/MuthayammalPage';
import { VitVellorePage } from './pages/VitVellorePage';
import { PalsPage } from './pages/PalsPage';
import { NaandiPage } from './pages/NaandiPage';
import { MahindraPage } from './pages/MahindraPage';
import { MahindraPridePage } from './pages/MahindraPridePage';
import { PartnerInstitutesPage } from './pages/PartnerInstitutesPage';
import { AnchorInstitutesPage } from './pages/AnchorInstitutesPage';
import { FrameworkPage } from './pages/FrameworkPage';
import { TeachingMethodologyPage } from './pages/TeachingMethodologyPage';
import { StudentBenefitsPage } from './pages/StudentBenefitsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AdminReviewsPage } from './pages/AdminReviewsPage';
import { SourcesPage } from './pages/SourcesPage';
import { AboutPage } from './pages/AboutPage';

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <div className="text-xs font-bold uppercase tracking-[0.14em] text-gold-600">404</div>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy-900">Page not found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The requested portal page does not exist. Return to the homepage to browse all verified sections.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/institutions/muthayammal" element={<MuthayammalPage />} />
          <Route path="/institutions/vit-vellore" element={<VitVellorePage />} />
          <Route path="/organisations/pals" element={<PalsPage />} />
          <Route path="/organisations/naandi" element={<NaandiPage />} />
          <Route path="/organisations/mahindra" element={<MahindraPage />} />
          <Route path="/programmes/mahindra-pride-classroom" element={<MahindraPridePage />} />
          <Route path="/pals/partner-institutes" element={<PartnerInstitutesPage />} />
          <Route path="/pals/anchor-institutes" element={<AnchorInstitutesPage />} />
          <Route path="/framework" element={<FrameworkPage />} />
          <Route path="/teaching-methodology" element={<TeachingMethodologyPage />} />
          <Route path="/student-benefits" element={<StudentBenefitsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/admin/reviews" element={<AdminReviewsPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
export default App;
