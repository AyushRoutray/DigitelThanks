import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

const mockDataByPath: Record<string, unknown> = {
  "/api/account": {
    id: "mock-account",
    accountNumber: "1234567890",
    balance: "125000.00",
    accountType: "Savings",
  },
  "/api/service-status": {
    id: "mock-service-status",
    count: 4,
    status: "All services active",
    actionDue: false,
  },
  "/api/products": [
    { id: "wifi", name: "Fiber Wi-Fi", description: "Fast home internet", price: "1999.00", discount: "1200.00", category: "connections", icon: "wifi", badge: "Popular", badgeColor: "warning" },
    { id: "phone", name: "Postpaid Plan", description: "Flexible mobile plan", price: "499.00", discount: "100.00", category: "connections", icon: "phone", badge: "New", badgeColor: "primary" },
    { id: "sim", name: "SIM Upgrade", description: "Instant SIM replacement", price: "99.00", discount: "0.00", category: "connections", icon: "sim", badge: "Offer", badgeColor: "success" },
    { id: "credit-card", name: "Credit Card", description: "Manage finances", price: "0.00", discount: "0.00", category: "finance", icon: "credit-card", badge: "Best", badgeColor: "primary" },
    { id: "briefcase", name: "DigiTel Finance", description: "Loans and EMI", price: "0.00", discount: "0.00", category: "finance", icon: "briefcase", badge: "Fast", badgeColor: "warning" },
  ],
  "/api/cashback-offers": [
    { id: "cashback-1", title: "Refer & Earn", fromAmount: "100.00", toAmount: "500.00", icon: "💰", bgColor: "bg-gradient-to-r from-red-500 to-red-600" },
  ],
  "/api/emi-card": {
    id: "emi-card",
    title: "EMI Card",
    description: "Enjoy 0% EMI on select purchases",
    icon: "credit-card",
  },
  "/api/rewards": [
    { id: "reward-1", code: "WELCOME10", title: "Welcome Bonus", amount: "100.00", description: "Bonus cashback", icon: "🎁" },
  ],
  "/api/services": [
    { id: "service-1", name: "Money Transfer", description: "Quick transfers", icon: "rupee", category: "payments", isActive: true },
    { id: "service-2", name: "Bill Pay", description: "Utility bills", icon: "history", category: "payments", isActive: true },
    { id: "service-3", name: "Loan EMI", description: "EMI payments", icon: "building", category: "finance", isActive: true },
    { id: "service-4", name: "Secure Pay", description: "Protected payments", icon: "shield", category: "security", isActive: true },
  ],
};

function getMockData(url: string) {
  return mockDataByPath[url] ?? mockDataByPath[`/${url.replace(/^\/+/, "")}`];
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const url = queryKey.join("/") as string;

    try {
      const res = await fetch(url, {
        credentials: "include",
      });

      if (unauthorizedBehavior === "returnNull" && res.status === 401) {
        return null;
      }

      await throwIfResNotOk(res);

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Expected JSON response");
      }

      return await res.json();
    } catch (error) {
      const fallback = getMockData(url);
      if (fallback !== undefined) {
        return fallback as T;
      }
      throw error;
    }
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
