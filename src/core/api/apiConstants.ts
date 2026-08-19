/**
 * API Constants — single source of truth for every backend endpoint.
 *
 * All paths are absolute from the gateway root (http://localhost:8000).
 * Change VITE_BASE_URL in .env to switch environments; never hardcode a host here.
 *
 * Gateway route → service mapping:
 *   /api/v1/auth/**                 → auth-service        (PUBLIC)
 *   /api/v1/users/**                → user-service        (PROTECTED)
 *   /api/v1/customer/appointments/**→ appointment-service (PROTECTED)
 *   /api/v1/appointments/**         → appointment-service (PROTECTED)
 *   /api/v1/providers/**            → appointment-service (PROTECTED)
 *   /api/v1/registration/**         → appointment-service (PROTECTED)
 *   /api/v1/payments/**             → payment-service     (PROTECTED)
 *   /api/v1/notifications/**        → notification-service(PROTECTED)
 *   /api/v1/promotions/**           → promotion-service   (PROTECTED)
 */

// ─── Auth Service (PUBLIC — no JWT needed) ──────────────────────────────────
export const AUTH = {
  LOGIN_EMAIL:         "/api/v1/auth/login",
  LOGIN_OTP_REQUEST:   "/api/v1/auth/login/otp",
  LOGIN_OTP_VERIFY:    "/api/v1/auth/login/verify-otp",
  REFRESH_TOKEN:       "/api/v1/auth/refresh",
  LOGOUT:              "/api/v1/auth/logout",
  FORGOT_PASSWORD_REQ: "/api/v1/auth/forgot-password/request",
  FORGOT_PASSWORD_RST: "/api/v1/auth/forgot-password/reset",
} as const;

// ─── User Service (PROTECTED) ───────────────────────────────────────────────
export const USERS = {
  REGISTER_CUSTOMER: "/api/v1/users/register/customer",
  REGISTER_BUSINESS: "/api/v1/users/register/business",
  VERIFY_PHONE:      "/api/v1/users/verify-phone",
  PROFILE:           "/api/v1/users/profile",
  PROFILE_BY_ID:     (id: string) => `/api/v1/users/${id}`,
} as const;

// ─── Appointment Service — Customer endpoints (PROTECTED) ───────────────────
export const APPOINTMENTS = {
  HOME:              "/api/v1/customer/appointments/home",
  SERVICES_LIST:     "/api/v1/customer/appointments/services",
  SERVICE_DETAIL:    (serviceId: string) =>
                       `/api/v1/customer/appointments/services/${serviceId}`,
  AVAILABILITY_CAL:  (serviceId: string) =>
                       `/api/v1/customer/appointments/services/${serviceId}/availability/calendar`,
  AVAILABILITY_DAY:  (serviceId: string) =>
                       `/api/v1/customer/appointments/services/${serviceId}/availability`,
  // BOOK:              "/api/v1/customer/appointments/bookings",
  CREATE_BOOKING: "/api/v1/customer/appointments/bookings",
  MY_BOOKINGS:       "/api/v1/customer/appointments/bookings/me",
  BOOKING_DETAILS:   (bookingId: string) => `/api/v1/customer/appointments/bookings/${bookingId}/details`,
  CANCEL:            (bookingId: string) => `/api/v1/customer/appointments/bookings/${bookingId}/cancel`,
  CHECKOUT_PREVIEW:  "/api/v1/customer/appointments/checkout/preview",
} as const;

// ─── Appointment Service — Provider/Registration endpoints (PROTECTED) ───────
export const PROVIDERS = {
  PROFILE:          (businessId: string) => `/api/v1/customer/appointments/businesses/${businessId}`,
  SERVICES:         (businessId: string) => `/api/v1/providers/${businessId}/services`,
  AVAILABILITY_SET: (businessId: string) => `/api/v1/providers/${businessId}/availability`,
  REVIEWS:          (businessId: string) => `/api/v1/customer/appointments/businesses/${businessId}/reviews`,
  SUBMIT_REVIEW:    (businessId: string) => `/api/v1/customer/appointments/businesses/${businessId}/reviews`,
} as const;

export const REGISTRATION = {
  BUSINESS_REGISTER: "/api/v1/registration/business",
} as const;

// ─── Payment Service (PROTECTED) ────────────────────────────────────────────
export const PAYMENTS = {
  INITIATE:    "/api/v1/payments/initiate",
  STATUS:      (paymentId: string) => `/api/v1/payments/${paymentId}/status`,
  REFUND:      (paymentId: string) => `/api/v1/payments/${paymentId}/refund`,
} as const;

// ─── Notification Service (PROTECTED) ───────────────────────────────────────
export const NOTIFICATIONS = {
  LIST:   "/api/v1/notifications",
  MARK_READ: (id: string) => `/api/v1/notifications/${id}/read`,
} as const;

// ─── Promotion Service (PROTECTED) ──────────────────────────────────────────
export const PROMOTIONS = {
  LIST:   "/api/v1/promotions",
  DETAIL: (id: string) => `/api/v1/promotions/${id}`,
  APPLY:  "/api/v1/promotions/apply",
} as const;

/**
 * PUBLIC_ROUTES — paths the JWT interceptor must NOT attach Authorization to.
 * Keep in sync with AUTH constants above.
 */
export const PUBLIC_ROUTES: string[] = [
  AUTH.LOGIN_EMAIL,
  AUTH.LOGIN_OTP_REQUEST,
  AUTH.LOGIN_OTP_VERIFY,
  AUTH.REFRESH_TOKEN,
  AUTH.FORGOT_PASSWORD_REQ,
  AUTH.FORGOT_PASSWORD_RST,
  USERS.REGISTER_CUSTOMER,
  USERS.REGISTER_BUSINESS,
  USERS.VERIFY_PHONE,
];
