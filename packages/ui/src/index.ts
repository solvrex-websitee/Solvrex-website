// Shared design system + components/data/lib consumed by the apps.
// Server-only helpers (Resend handler, sitemap/robots) live in "@solvrex/ui/server".

// lib
export * from "./lib/theme";
export * from "./lib/site";
export * from "./lib/seo";
export * from "./lib/pricing";

// data
export * from "./data/services";
export * from "./data/resources";
export * from "./data/blogs";
export * from "./data/roles";
export * from "./data/careerServices";

// chrome
export { Navbar } from "./components/Navbar";
export { Footer } from "./components/Footer";
export { JsonLd } from "./components/JsonLd";
export { default as BubbleBackground } from "./components/BubbleBackground";
export { FluxLinesBackground } from "./components/FluxLinesBackground";
export { FloatingBubbles } from "./components/ui/FloatingBubbles";

// homepages (app-specific entry points; both live here, each app imports one)
export { Home } from "./components/Home";
export { HomeBusiness } from "./components/HomeBusiness";

// page bodies (shared across both apps)
export { ServicesPage } from "./components/ServicesPage";
export { ServiceDetailPage } from "./components/ServiceDetailPage";
export { BusinessEngagementCards } from "./components/BusinessEngagementCards";
export { ConnectedTechnologyNetwork } from "./components/ConnectedTechnologyNetwork";
export { ConnectedCareerNetwork } from "./components/ConnectedCareerNetwork";
export { DigitalWaveCanvas } from "./components/DigitalWaveCanvas";
export { BusinessOutcomeFlipCards } from "./components/BusinessOutcomeFlipCards";
export { BusinessEngagementPillars } from "./components/BusinessEngagementPillars";
export { HeroLivingDashboard } from "./components/HeroLivingDashboard";
export { CareersPage } from "./components/CareersPage";
export { OpenRoles } from "./components/OpenRoles";
export { RoleCard } from "./components/RoleCard";
export { StayConnected } from "./components/StayConnected";

export { CategoryPage } from "./components/CategoryPage";
export { RoleDetailPage } from "./components/RoleDetailPage";
export { ResourcesIndex } from "./components/ResourcesIndex";
export { default as ResourceGrid } from "./components/ResourceGrid/ResourceGrid";
export { ArticlePage } from "./components/ArticlePage";
export { BlogsIndex } from "./components/BlogsIndex";
export { BlogDetailPage } from "./components/BlogDetailPage";
export { default as BlogCard, type BlogCardProps } from "./components/BlogCard";
export { PricingPage } from "./components/PricingPage";
export { AboutPage } from "./components/AboutPage";
export { ContactPage } from "./components/ContactPage";
export { BookPage } from "./components/BookPage";
