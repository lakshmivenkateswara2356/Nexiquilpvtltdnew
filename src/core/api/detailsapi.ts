// core/api/detailsApi.ts

export const checkoutPreviewMock = async () => {
  return {
    customerPrefill: {
      customerId: "f7d8c3af-b9e7-4c2d-a95f-2db1544f5222",
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "+919999999999"
    },
    businessInfo: {
      businessId: "6aa5f5e2-1111-4db2-8fd1-7db111111111",
      businessName: "Zen Wellness Studio"
    },
    serviceInfo: {
      serviceId: "3d2fdaf1-8d3f-4a10-8ef8-8f37ab919333",
      serviceName: "Deep Tissue Therapy",
      pricingOptionId: "5a6b3d3f-2d7c-4020-9a7a-6ce5fcf84444",
      pricingOptionName: "60 Minutes"
    }
  };
};