# Calorye Multi-Service Platform - Architecture

## Overview

Calorye is a multi-service consumer platform offering Food Delivery, Subscriptions, Fashion, Appointments, and Events booking. Built with React (Web) and React Native (Mobile), using REST APIs on AWS.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT APPLICATIONS                            │
├───────────────────────────────┬─────────────────────────────────────────┤
│     React Web (Vite + TS)     │       React Native (iOS/Android)        │
└───────────────────────────────┴─────────────────────────────────────────┘
                                      │
                    ┌─────────────────▼─────────────────┐
                    │       AWS CloudFront CDN          │
                    │      (Static Assets - S3)         │
                    └─────────────────┬─────────────────┘
                                      │
                    ┌─────────────────▼─────────────────┐
                    │       AWS API Gateway             │
                    │   ┌─────────────────────────┐     │
                    │   │  AWS Cognito (Auth)     │     │
                    │   └─────────────────────────┘     │
                    └─────────────────┬─────────────────┘
                                      │
┌─────────────────────────────────────▼───────────────────────────────────┐
│                         BACKEND MICROSERVICES                            │
├─────────────┬──────────────┬──────────────┬──────────────┬──────────────┤
│ User        │ Food         │ Fashion      │ Appointment  │ Event        │
│ Service     │ Service      │ Service      │ Service      │ Service      │
├─────────────┴──────────────┴──────────────┴──────────────┴──────────────┤
│ Payment Service │ Subscription Service │ Notification Service           │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────▼─────────────────┐
                    │           DATA LAYER              │
                    │  ┌─────────┐ ┌─────────┐ ┌─────┐  │
                    │  │ RDS     │ │ Redis   │ │ S3  │  │
                    │  │(Postgres)│ │(Cache)  │ │Media│  │
                    │  └─────────┘ └─────────┘ └─────┘  │
                    └───────────────────────────────────┘
```

---

## Project Structure

### Recommended Monorepo Layout

```
calorye-platform/
├── apps/
│   ├── web/                          # React Web Application
│   │   ├── src/
│   │   ├── public/
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── mobile/                       # React Native Application
│       ├── src/
│       ├── ios/
│       ├── android/
│       └── package.json
│
├── packages/
│   ├── shared/                       # Shared code between web & mobile
│   │   ├── src/
│   │   │   ├── api/                  # API client & services
│   │   │   ├── types/                # TypeScript types
│   │   │   ├── utils/                # Utility functions
│   │   │   └── constants/            # Shared constants
│   │   └── package.json
│   │
│   ├── ui/                           # Cross-platform UI components
│   │   └── package.json
│   │
│   └── hooks/                        # Shared React hooks
│       └── package.json
│
├── package.json                      # Workspace root
├── turbo.json                        # Turborepo config
└── tsconfig.base.json               # Shared TS config
```

### Web Application Structure (apps/web/src/)

```
src/
├── core/                             # Core application setup
│   ├── api/
│   │   ├── apiClient.ts              # Axios instance with interceptors
│   │   ├── interceptors.ts           # Auth, error handling
│   │   └── endpoints.ts              # API endpoint constants
│   ├── config/
│   │   ├── env.ts                    # Environment variables
│   │   └── constants.ts              # App constants
│   ├── hooks/
│   │   ├── useApi.ts                 # Generic API hook
│   │   └── useAuth.ts                # Authentication hook
│   └── types/
│       ├── api.ts                    # API response types
│       └── common.ts                 # Common types
│
├── features/                         # Feature modules (domain-driven)
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── OTPVerification.tsx
│   │   ├── hooks/
│   │   │   └── useAuthForm.ts
│   │   ├── services/
│   │   │   └── authService.ts
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── types/
│   │   │   └── auth.types.ts
│   │   └── pages/
│   │       ├── LoginPage.tsx
│   │       └── RegisterPage.tsx
│   │
│   ├── home/
│   │   ├── components/
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── FeaturedSection.tsx
│   │   │   └── QuickActions.tsx
│   │   └── pages/
│   │       └── HomePage.tsx
│   │
│   ├── food/
│   │   ├── components/
│   │   │   ├── RestaurantCard.tsx
│   │   │   ├── MenuItemCard.tsx
│   │   │   ├── FoodCart.tsx
│   │   │   ├── SubscriptionPlanCard.tsx
│   │   │   └── DeliveryTracker.tsx
│   │   ├── hooks/
│   │   │   ├── useRestaurants.ts
│   │   │   ├── useMenuItems.ts
│   │   │   ├── useFoodCart.ts
│   │   │   └── useSubscription.ts
│   │   ├── services/
│   │   │   ├── foodService.ts
│   │   │   └── subscriptionService.ts
│   │   ├── types/
│   │   │   └── food.types.ts
│   │   └── pages/
│   │       ├── FoodHomePage.tsx
│   │       ├── RestaurantListPage.tsx
│   │       ├── RestaurantDetailPage.tsx
│   │       ├── FoodCartPage.tsx
│   │       └── SubscriptionPage.tsx
│   │
│   ├── fashion/
│   │   ├── components/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGallery.tsx
│   │   │   ├── SizeSelector.tsx
│   │   │   ├── ColorPicker.tsx
│   │   │   └── WishlistButton.tsx
│   │   ├── hooks/
│   │   │   ├── useProducts.ts
│   │   │   ├── useFashionCart.ts
│   │   │   └── useWishlist.ts
│   │   ├── services/
│   │   │   └── fashionService.ts
│   │   ├── types/
│   │   │   └── fashion.types.ts
│   │   └── pages/
│   │       ├── FashionHomePage.tsx
│   │       ├── CatalogPage.tsx
│   │       ├── ProductDetailPage.tsx
│   │       └── WishlistPage.tsx
│   │
│   ├── appointments/
│   │   ├── components/
│   │   │   ├── ProviderCard.tsx
│   │   │   ├── TimeSlotPicker.tsx
│   │   │   ├── CalendarView.tsx
│   │   │   └── AppointmentCard.tsx
│   │   ├── hooks/
│   │   │   ├── useProviders.ts
│   │   │   ├── useAvailableSlots.ts
│   │   │   └── useAppointments.ts
│   │   ├── services/
│   │   │   └── appointmentService.ts
│   │   ├── types/
│   │   │   └── appointment.types.ts
│   │   └── pages/
│   │       ├── AppointmentHomePage.tsx
│   │       ├── ProviderListPage.tsx
│   │       ├── ProviderDetailPage.tsx
│   │       ├── BookingPage.tsx
│   │       └── MyAppointmentsPage.tsx
│   │
│   ├── events/
│   │   ├── components/
│   │   │   ├── EventCard.tsx
│   │   │   ├── EventBanner.tsx
│   │   │   ├── SeatMap.tsx
│   │   │   └── TicketCard.tsx
│   │   ├── hooks/
│   │   │   ├── useEvents.ts
│   │   │   ├── useEventDetails.ts
│   │   │   └── useTickets.ts
│   │   ├── services/
│   │   │   └── eventService.ts
│   │   ├── types/
│   │   │   └── event.types.ts
│   │   └── pages/
│   │       ├── EventHomePage.tsx
│   │       ├── EventListPage.tsx
│   │       ├── EventDetailPage.tsx
│   │       └── MyTicketsPage.tsx
│   │
│   ├── payments/
│   │   ├── components/
│   │   │   ├── PaymentMethodSelector.tsx
│   │   │   ├── CardForm.tsx
│   │   │   ├── UPIForm.tsx
│   │   │   └── OrderSummary.tsx
│   │   ├── hooks/
│   │   │   ├── usePayment.ts
│   │   │   └── useSavedCards.ts
│   │   ├── services/
│   │   │   └── paymentService.ts
│   │   ├── types/
│   │   │   └── payment.types.ts
│   │   └── pages/
│   │       ├── CheckoutPage.tsx
│   │       ├── PaymentPage.tsx
│   │       └── PaymentSuccessPage.tsx
│   │
│   └── profile/
│       ├── components/
│       │   ├── ProfileHeader.tsx
│       │   ├── AddressCard.tsx
│       │   └── OrderHistoryItem.tsx
│       ├── hooks/
│       │   ├── useProfile.ts
│       │   └── useAddresses.ts
│       ├── services/
│       │   └── profileService.ts
│       ├── types/
│       │   └── profile.types.ts
│       └── pages/
│           ├── ProfilePage.tsx
│           ├── EditProfilePage.tsx
│           ├── AddressesPage.tsx
│           ├── OrderHistoryPage.tsx
│           └── SettingsPage.tsx

│
├── shared/                           # Shared UI & utilities
│   ├── components/
│   │   ├── ui/                       # Primitive UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── Toast.tsx
│   │   │   └── index.ts
│   │   ├── layout/                   # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── Container.tsx
│   │   │   ├── TabBar.tsx
│   │   │   └── index.ts
│   │   └── forms/                    # Form components
│   │       ├── Form.tsx
│   │       ├── Select.tsx
│   │       ├── DatePicker.tsx
│   │       ├── TimePicker.tsx
│   │       ├── SearchBar.tsx
│   │       ├── FileUpload.tsx
│   │       └── index.ts
│   ├── utils/
│   │   ├── formatters.ts             # Date, currency, text formatters
│   │   ├── validators.ts             # Form validation utils
│   │   ├── storage.ts                # LocalStorage helpers
│   │   └── helpers.ts                # General helpers
│   └── assets/
│       ├── icons/
│       └── images/
│
├── routes/                           # Routing configuration
│   ├── index.tsx                     # Main router setup
│   ├── routes.ts                     # Route definitions
│   ├── guards/
│   │   ├── AuthGuard.tsx             # Protected route wrapper
│   │   └── GuestGuard.tsx            # Guest-only routes
│   └── layouts/
│       ├── MainLayout.tsx            # Authenticated layout
│       └── AuthLayout.tsx            # Auth pages layout
│
├── store/                            # Global state (if using Redux)
│   ├── index.ts
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── cartSlice.ts
│   │   └── uiSlice.ts
│   └── hooks.ts
│
├── App.tsx                           # Root component
├── main.tsx                          # Entry point
└── index.css                         # Global styles
```

---

## Technology Stack

### Frontend (Web)

| Category         | Technology                                      |
| ---------------- | ----------------------------------------------- |
| Framework        | React 18 + TypeScript                           |
| Build Tool       | Vite                                            |
| Styling          | Tailwind CSS                                    |
| State Management | React Query (server) + Context/Zustand (client) |
| Routing          | React Router v6                                 |
| Forms            | React Hook Form + Zod                           |
| HTTP Client      | Axios                                           |
| Icons            | Lucide React                                    |

### Frontend (Mobile)

| Category         | Technology                   |
| ---------------- | ---------------------------- |
| Framework        | React Native + TypeScript    |
| Navigation       | React Navigation             |
| Styling          | NativeWind (Tailwind for RN) |
| State Management | React Query + Zustand        |
| Storage          | AsyncStorage                 |

### Backend & Cloud (AWS)

| Category       | Technology              |
| -------------- | ----------------------- |
| API Gateway    | AWS API Gateway         |
| Authentication | AWS Cognito             |
| Compute        | AWS Lambda / ECS        |
| Database       | AWS RDS (PostgreSQL)    |
| Cache          | AWS ElastiCache (Redis) |
| Storage        | AWS S3                  |
| CDN            | AWS CloudFront          |
| Notifications  | AWS SNS / SES           |

---

## API Architecture

### API Client Structure

```typescript
// core/api/apiClient.ts
import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Handle token refresh or logout
    }
    return Promise.reject(error);
  },
);

export default apiClient;
```

### Service Layer Pattern

```typescript
// features/food/services/foodService.ts
import apiClient from "@/core/api/apiClient";
import { Restaurant, MenuItem, Order } from "../types/food.types";

export const foodService = {
  getRestaurants: (params?: RestaurantFilters) =>
    apiClient.get<Restaurant[]>("/food/restaurants", { params }),

  getRestaurantById: (id: string) =>
    apiClient.get<Restaurant>(`/food/restaurants/${id}`),

  getMenuItems: (restaurantId: string) =>
    apiClient.get<MenuItem[]>(`/food/restaurants/${restaurantId}/menu`),

  createOrder: (order: CreateOrderDTO) =>
    apiClient.post<Order>("/food/orders", order),

  getOrderStatus: (orderId: string) =>
    apiClient.get<Order>(`/food/orders/${orderId}`),
};
```

### React Query Integration

```typescript
// features/food/hooks/useRestaurants.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { foodService } from "../services/foodService";

export const useRestaurants = (filters?: RestaurantFilters) => {
  return useQuery({
    queryKey: ["restaurants", filters],
    queryFn: () => foodService.getRestaurants(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: foodService.createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
```

---

## Page Routes Configuration

```typescript
// routes/routes.ts
export const ROUTES = {
  // Public
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",

  // Main
  HOME: "/",

  // Food Module
  FOOD_HOME: "/food",
  RESTAURANTS: "/food/restaurants",
  RESTAURANT_DETAIL: "/food/restaurants/:id",
  FOOD_CART: "/food/cart",
  FOOD_SUBSCRIPTION: "/food/subscription",
  SUBSCRIPTION_PLANS: "/food/subscription/plans",

  // Fashion Module
  FASHION_HOME: "/fashion",
  CATALOG: "/fashion/catalog",
  PRODUCT_DETAIL: "/fashion/products/:id",
  WISHLIST: "/fashion/wishlist",

  // Appointments Module
  APPOINTMENTS_HOME: "/appointments",
  PROVIDERS: "/appointments/providers",
  PROVIDER_DETAIL: "/appointments/providers/:id",
  BOOKING: "/appointments/book/:providerId",
  MY_APPOINTMENTS: "/appointments/my",

  // Events Module
  EVENTS_HOME: "/events",
  EVENT_LIST: "/events/list",
  EVENT_DETAIL: "/events/:id",
  MY_TICKETS: "/events/tickets",

  // Common
  CHECKOUT: "/checkout",
  PAYMENT: "/payment",
  PAYMENT_SUCCESS: "/payment/success",
  PROFILE: "/profile",
  ADDRESSES: "/profile/addresses",
  ORDER_HISTORY: "/profile/orders",
  SETTINGS: "/settings",
  NOTIFICATIONS: "/notifications",
} as const;
```

---

## Key Design Principles

### 1. Feature-Based Architecture

- Each feature is self-contained with its own components, hooks, services, and types
- Promotes code ownership and reduces coupling between features
- Easy to add/remove features without affecting others

### 2. Separation of Concerns

- **Components**: Pure UI rendering
- **Hooks**: Business logic and state management
- **Services**: API communication
- **Types**: TypeScript definitions

### 3. Shared Code Strategy

- Core UI components live in `shared/components/ui/`
- Feature-specific components stay within feature folders
- Cross-cutting utilities in `shared/utils/`

### 4. API Layer Abstraction

- Single axios instance with interceptors
- Domain-specific service files
- React Query for caching and synchronization

### 5. Type Safety

- Full TypeScript coverage
- Shared types between features where needed
- API response types match backend contracts

---

## Scalability Considerations

### Adding New Services

1. Create new feature folder under `features/`
2. Add service endpoints to `core/api/endpoints.ts`
3. Create feature-specific types, services, hooks, and components
4. Add routes to `routes/routes.ts`
5. Update navigation components

### Performance Optimizations

- Code splitting with lazy loading (`React.lazy`)
- Image optimization via CDN
- React Query caching strategy
- Virtualized lists for large datasets

### Future Expansion Ready

- Monorepo structure supports additional apps
- Shared packages enable code reuse
- Feature flags for gradual rollouts
- Modular architecture allows micro-frontend migration
