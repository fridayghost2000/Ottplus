import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import HomePage from '@/pages/Home'
import ProductsPage from '@/pages/Products'
import IndustryPage from '@/pages/Industry'
import PricingPage from '@/pages/Pricing'
import ResourcesPage from '@/pages/Resources'
import RequestDemoPage from '@/pages/RequestDemo'
import ContactSalesPage from '@/pages/ContactSales'
import NotFoundPage from '@/pages/NotFound'
import { ROUTES } from './routes.config'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PRODUCTS} element={<ProductsPage />} />
          <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductsPage />} />
          <Route path={ROUTES.INDUSTRIES_CATALOG} element={<IndustryPage />} />
          <Route path={ROUTES.INDUSTRY_DETAIL} element={<IndustryPage />} />
          <Route path={ROUTES.PRICING} element={<PricingPage />} />
          <Route path={ROUTES.RESOURCES} element={<ResourcesPage />} />
          <Route path={ROUTES.RESOURCE_DETAIL} element={<ResourcesPage />} />
          <Route path={ROUTES.REQUEST_DEMO} element={<RequestDemoPage />} />
          <Route path={ROUTES.CONTACT_SALES} element={<ContactSalesPage />} />
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
