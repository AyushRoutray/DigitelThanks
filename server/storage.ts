import { randomUUID } from "crypto";
import type {
  Account,
  InsertAccount,
  Service,
  InsertService,
  Product,
  InsertProduct,
  Reward,
  InsertReward,
  CashbackOffer,
  InsertCashbackOffer,
  EmiCard,
  InsertEmiCard,
  ServiceStatus,
  InsertServiceStatus,
} from "@shared/schema";

// Storage interface for all app data
export interface IStorage {
  // Account methods
  getAccount(): Promise<Account | undefined>;
  updateAccount(account: Partial<Account>): Promise<Account>;
  
  // Service methods
  getServices(): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | undefined>;
  
  // Product methods
  getProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  
  // Reward methods
  getRewards(): Promise<Reward[]>;
  
  // Cashback methods
  getCashbackOffers(): Promise<CashbackOffer[]>;
  
  // EMI Card methods
  getEmiCard(): Promise<EmiCard | undefined>;
  
  // Service Status methods
  getServiceStatus(): Promise<ServiceStatus | undefined>;
}

export class MemStorage implements IStorage {
  private account: Account | undefined;
  private services: Map<string, Service>;
  private products: Map<string, Product>;
  private rewards: Map<string, Reward>;
  private cashbackOffers: Map<string, CashbackOffer>;
  private emiCard: EmiCard | undefined;
  private serviceStatus: ServiceStatus | undefined;

  constructor() {
    this.services = new Map();
    this.products = new Map();
    this.rewards = new Map();
    this.cashbackOffers = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize account
    this.account = {
      id: randomUUID(),
      accountNumber: "****1234",
      balance: "1068.07",
      accountType: "Savings",
    };

    // Initialize service status
    this.serviceStatus = {
      id: randomUUID(),
      count: 2,
      status: "no action due",
      actionDue: false,
    };

    // Initialize EMI card
    this.emiCard = {
      id: randomUUID(),
      title: "INSTA EMI CARD",
      description: "Shop products On easy EMI",
      icon: "credit-card",
    };

    // Initialize services
    const serviceList: Service[] = [
      {
        id: randomUUID(),
        name: "UPI & Payments",
        description: "Make payments using UPI",
        icon: "rupee",
        category: "banking",
        isActive: true,
      },
      {
        id: randomUUID(),
        name: "History",
        description: "View transaction history",
        icon: "history",
        category: "banking",
        isActive: true,
      },
      {
        id: randomUUID(),
        name: "Transparent Banking",
        description: "Banking transparency",
        icon: "building",
        category: "banking",
        isActive: true,
      },
      {
        id: randomUUID(),
        name: "Safe Banking",
        description: "Secure banking",
        icon: "shield",
        category: "banking",
        isActive: true,
      },
    ];
    serviceList.forEach((service) => this.services.set(service.id, service));

    // Initialize products
    const productList: Product[] = [
      {
        id: randomUUID(),
        name: "Wi-Fi",
        description: "High-speed internet",
        price: "1200",
        discount: "1200",
        category: "connections",
        icon: "wifi",
        badge: "Offer",
        badgeColor: "primary",
      },
      {
        id: randomUUID(),
        name: "Upgrade To Postpaid",
        description: "Switch to postpaid",
        price: "0",
        discount: null,
        category: "connections",
        icon: "phone",
        badge: "No daily",
        badgeColor: "warning",
      },
      {
        id: randomUUID(),
        name: "New Prepaid SIM",
        description: "Get new prepaid SIM",
        price: "0",
        discount: null,
        category: "connections",
        icon: "sim",
        badge: null,
        badgeColor: null,
      },
      {
        id: randomUUID(),
        name: "Debit Card",
        description: "Get Airtel debit card",
        price: "0",
        discount: null,
        category: "connections",
        icon: "credit-card",
        badge: null,
        badgeColor: null,
      },
      {
        id: randomUUID(),
        name: "Business Loan",
        description: "Loan for businesses",
        price: null,
        discount: null,
        category: "finance",
        icon: "briefcase",
        badge: "⚡",
        badgeColor: "warning",
      },
      {
        id: randomUUID(),
        name: "Credit Cards",
        description: "Apply for credit card",
        price: null,
        discount: null,
        category: "finance",
        icon: "credit-card",
        badge: null,
        badgeColor: null,
      },
      {
        id: randomUUID(),
        name: "Fixed Deposit",
        description: "Invest in FD",
        price: null,
        discount: null,
        category: "finance",
        icon: "piggy-bank",
        badge: "84%",
        badgeColor: "success",
      },
      {
        id: randomUUID(),
        name: "Insta EMI Card",
        description: "Shop on EMI",
        price: null,
        discount: null,
        category: "finance",
        icon: "receipt",
        badge: null,
        badgeColor: null,
      },
    ];
    productList.forEach((product) => this.products.set(product.id, product));

    // Initialize rewards
    const reward: Reward = {
      id: randomUUID(),
      code: "REWARDS123",
      title: "Get ₹960* Cashback",
      amount: "960",
      description: "Cashback offer",
      icon: "gift",
    };
    this.rewards.set(reward.id, reward);

    // Initialize cashback offer
    const cashback: CashbackOffer = {
      id: randomUUID(),
      title: "Turn your ₹299 into ₹960 Cashback!",
      fromAmount: "299",
      toAmount: "960",
      icon: "cash",
      bgColor: "green",
    };
    this.cashbackOffers.set(cashback.id, cashback);
  }

  async getAccount(): Promise<Account | undefined> {
    return this.account;
  }

  async updateAccount(update: Partial<Account>): Promise<Account> {
    if (this.account) {
      this.account = { ...this.account, ...update };
    }
    return this.account!;
  }

  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getServiceById(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category
    );
  }

  async getRewards(): Promise<Reward[]> {
    return Array.from(this.rewards.values());
  }

  async getCashbackOffers(): Promise<CashbackOffer[]> {
    return Array.from(this.cashbackOffers.values());
  }

  async getEmiCard(): Promise<EmiCard | undefined> {
    return this.emiCard;
  }

  async getServiceStatus(): Promise<ServiceStatus | undefined> {
    return this.serviceStatus;
  }
}

export const storage = new MemStorage();
