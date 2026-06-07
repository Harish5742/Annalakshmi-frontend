import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Public pages
import Home from "@/pages/index";
import About from "@/pages/about";
import Plans from "@/pages/plans";
import Menu from "@/pages/menu";
import HowItWorks from "@/pages/how-it-works";
import FAQ from "@/pages/faq";
import Contact from "@/pages/contact";
import Login from "@/pages/login";
import Register from "@/pages/register";
import ForgotPassword from "@/pages/forgot-password";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import Refund from "@/pages/refund";
import Unauthorized from "@/pages/unauthorized";
import NotFound from "@/pages/not-found";

// Customer pages
import CustomerDashboard from "@/pages/customer/dashboard";
import CustomerProfile from "@/pages/customer/profile";
import CustomerAddress from "@/pages/customer/address";
import CustomerPlans from "@/pages/customer/plans";
import CustomerCheckout from "@/pages/customer/checkout";
import CustomerPaymentSummary from "@/pages/customer/payment-summary";
import CustomerSubscription from "@/pages/customer/subscription";
import CustomerHistory from "@/pages/customer/history";
import CustomerMenu from "@/pages/customer/menu";
import CustomerDelivery from "@/pages/customer/delivery";
import CustomerNotifications from "@/pages/customer/notifications";
import CustomerSettings from "@/pages/customer/settings";

// Admin pages
import AdminDashboard from "@/pages/admin/dashboard";
import AdminCustomers from "@/pages/admin/customers";
import AdminCustomerDetails from "@/pages/admin/customer-details";
import AdminSubscriptions from "@/pages/admin/subscriptions";
import AdminSubscriptionDetails from "@/pages/admin/subscription-details";
import AdminMealPlans from "@/pages/admin/meal-plans";
import AddMealPlan from "@/pages/admin/add-meal-plan";
import EditMealPlan from "@/pages/admin/edit-meal-plan";
import AdminDailyMenu from "@/pages/admin/daily-menu";
import AddDailyMenu from "@/pages/admin/add-daily-menu";
import EditDailyMenu from "@/pages/admin/edit-daily-menu";
import AdminAnalytics from "@/pages/admin/analytics";
import AdminDeliverySettings from "@/pages/admin/delivery-settings";
import AdminProfile from "@/pages/admin/profile";
import AdminSystemSettings from "@/pages/admin/system-settings";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Public */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/plans" component={Plans} />
      <Route path="/menu" component={Menu} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/faq" component={FAQ} />
      <Route path="/contact" component={Contact} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/refund" component={Refund} />
      <Route path="/unauthorized" component={Unauthorized} />

      {/* Customer */}
      <Route path="/customer/dashboard" component={CustomerDashboard} />
      <Route path="/customer/profile" component={CustomerProfile} />
      <Route path="/customer/address" component={CustomerAddress} />
      <Route path="/customer/plans" component={CustomerPlans} />
      <Route path="/customer/checkout" component={CustomerCheckout} />
      <Route path="/customer/payment-summary" component={CustomerPaymentSummary} />
      <Route path="/customer/subscription" component={CustomerSubscription} />
      <Route path="/customer/history" component={CustomerHistory} />
      <Route path="/customer/menu" component={CustomerMenu} />
      <Route path="/customer/delivery" component={CustomerDelivery} />
      <Route path="/customer/notifications" component={CustomerNotifications} />
      <Route path="/customer/settings" component={CustomerSettings} />

      {/* Admin */}
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/customers" component={AdminCustomers} />
      <Route path="/admin/customers/:id" component={AdminCustomerDetails} />
      <Route path="/admin/subscriptions" component={AdminSubscriptions} />
      <Route path="/admin/subscriptions/:id" component={AdminSubscriptionDetails} />
      <Route path="/admin/meal-plans" component={AdminMealPlans} />
      <Route path="/admin/meal-plans/add" component={AddMealPlan} />
      <Route path="/admin/meal-plans/:id/edit" component={EditMealPlan} />
      <Route path="/admin/daily-menu" component={AdminDailyMenu} />
      <Route path="/admin/daily-menu/add" component={AddDailyMenu} />
      <Route path="/admin/daily-menu/:id/edit" component={EditDailyMenu} />
      <Route path="/admin/analytics" component={AdminAnalytics} />
      <Route path="/admin/delivery-settings" component={AdminDeliverySettings} />
      <Route path="/admin/profile" component={AdminProfile} />
      <Route path="/admin/system-settings" component={AdminSystemSettings} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
