
export interface CallLog {
  id: number;
  date: string;
  time: string;
  caller: string;
  callerName?: string;
  lang: string;
  summary: string;
  status: 'Pending' | 'Validated' | 'Action Required';
  notes?: string;
}

export interface EmailMessage {
  id: string;
  sender: string;
  subject: string;
  date: string;
  content: string;
  status: 'New' | 'Analyzed' | 'Replied';
  analysis?: EmailAnalysis;
}

export interface EmailAnalysis {
  category: string;
  urgency: 'Low' | 'Medium' | 'High';
  summary: string;
  suggestedReply: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  type: 'Private' | 'Business' | 'Lead' | 'Vendor';
  notes?: string;
  website?: string;
  contactPerson?: string;
  logo?: string;
  // Business/Vendor specific
  bankDetails?: {
    iban: string;
    bic: string;
    bankName: string;
  };
  // Computed fields
  serviceCount?: number;
  rank?: 'Gold' | 'Silver' | 'Bronze' | 'Standard';
}

export type UserRole = 'Admin' | 'User' | 'Technician' | 'SuperAdmin' | 'Accountant';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  status: 'Active' | 'Inactive';
  password?: string; // For demo auth
}

export interface AppModule {
  id: string;
  label: string;
  path: string;
  description: string;
}

export interface Permission {
  page: string; // Matches path in AppModule
  canView: boolean;
  canEdit: boolean;
}

export interface RolePermissions {
  role: UserRole;
  permissions: Permission[];
}

export interface StockSettings {
  lowStockThreshold: number; // Red
  mediumStockThreshold: number; // Orange
}

export interface CompanyProfile {
  name: string;
  address: string;
  email: string;
  phone: string;
  iban: string;
  vatNumber: string;
  logo?: string;
  website?: string;
  loginBackground?: string;
  enabledModules?: { // New field to control app features per company
    ai: boolean;
    invoicing: boolean;
    planning: boolean;
  };
}

export interface KnowledgeBaseItem {
  id: string;
  type: 'text' | 'file' | 'url';
  category?: string;
  name: string;
  content: string; // Or file path/name
  dateAdded: string;
  fileName?: string; // For display
}

export interface CatalogVariation {
  name: string; // e.g. "Small", "Large"
  price: number;
}

export interface ServiceCatalogItem {
  id: string;
  name: string;
  description: string;
  defaultPrice: number;
  image?: string;
  variations?: CatalogVariation[];
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  reference: string;
  price: number;
  stock: number;
  image?: string;
  variations?: CatalogVariation[];
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  discountType: 'percent' | 'amount'; // New field
}

export interface VehicleDetails {
  make: string;
  model: string;
  year?: string;
  plate?: string;
  vin?: string;
}

export interface InvoiceData {
  id: string;
  ref: string;
  clientId?: string;
  clientName: string;
  clientAddress: string;
  clientLogo?: string;
  date: string;
  dueDate?: string;
  items: InvoiceItem[];
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue';
  type: 'Quote' | 'Invoice';
  vehicleDetails?: VehicleDetails;
  isBooked?: boolean; // True if generated in accounting
}

export interface VendorInvoice {
  id: string;
  vendorName: string;
  amount: number;
  currency: string;
  issueDate: string;
  dueDate: string;
  status: 'Pending' | 'Paid';
  category: string;
  attachment?: string; // Base64 image of the invoice
  isBooked?: boolean;
}

export interface FixedCost {
  id: string;
  name: string;
  amount: number;
  frequency: 'Monthly' | 'Yearly';
}

export interface ScanResult {
  type: 'VendorInvoice' | 'ClientInvoice' | 'Unknown';
  data: any;
}

export interface PlanningSlot {
  id: string;
  clientName: string;
  vehicle: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  status: 'AI_Suggested' | 'Confirmed' | 'Completed';
  isAiGenerated?: boolean; // New field to track source even if confirmed
  contactMethod?: 'Email' | 'WhatsApp';
  notes?: string;
}

export interface AiWorkshopInsight {
  message: string;
  focusMode: string;
  backgroundImage: string;
}

export enum Tab {
  CALLS = 'calls',
  EMAILS = 'emails',
  INVOICING = 'invoicing'
}

export interface DashboardStep {
  id: string;
  label: string;
  description: string;
  icon: any;
  path?: string;
  color: string;
  kpis: { label: string; value: string; color: string }[];
  actions: { id: number; text: string; urgent: boolean }[];
}

// SaaS Specific Types
export interface Tenant {
  id: string;
  name: string;
  email: string;
  contactPerson?: string;
  phone?: string;
  businessType: 'Garage' | 'Carrosserie' | 'Detailing' | 'Concession' | 'Autre';
  employeeCount: number;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  status: 'Active' | 'Paused' | 'Pending';
  mrr: number;
  usersCount: number;
  startDate: string;
  nextPaymentDate: string;
  modules: {
    ai: boolean;
    invoicing: boolean;
    planning: boolean;
  };
  dataAccessApproved?: boolean;
  // New usage fields
  usage?: {
    apiCalls: number;
    storageUsed: number; // MB
  };
  limits?: {
    maxApiCalls: number;
    maxUsers: number;
  };
  trialEndDate?: string;
}

export interface SaasLandingPage {
  id: string;
  slug: string; // URL friendly name
  title: string;
  headline: string;
  heroImage: string;
  primaryColor: string;
  features: { title: string; desc: string }[];
  pricing: { plan: string; price: string; features: string[] }[];
  isActive: boolean;
  customCode?: {
    html: string;
    css: string;
    js: string;
  };
}

// --- WORKFLOW AUTOMATION TYPES (N8N Style) ---
export type NodeType = 'trigger' | 'ai_process' | 'api_action' | 'condition' | 'email_response';

export interface WorkflowNode {
  id: string;
  type: NodeType;
  label: string;
  icon?: string;
  position: { x: number, y: number };
  data: {
    // Configuration fields
    provider?: string;
    model?: string;
    prompt?: string; // For AI
    endpoint?: string; // For API
    method?: 'GET' | 'POST';
    headers?: string;
    body?: string; // For API
    conditionField?: string; // For Logic
    conditionValue?: string;
  };
}

export interface WorkflowConnection {
  id: string;
  from: string;
  to: string;
}

export interface TenantWorkflow {
  id: string;
  tenantId: string;
  name: string;
  isActive: boolean;
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
}

// ACCOUNTING TYPES (SWISS PME)
export interface AccountingAccount {
  code: string; // 1000, 3200 etc.
  name: string;
  type: 'Actif' | 'Passif' | 'Charge' | 'Produit';
}

export interface AccountingEntry {
  id: string;
  date: string;
  docRef: string; // Invoice Ref
  description: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  type: 'Sales' | 'Purchase' | 'Manual';
  attachment?: string; // Base64/URL of the source doc
}

export interface WorkflowRunLog {
  id: string;
  timestamp: string;
  status: 'Success' | 'Error';
  logs: string[];
  duration: string;
}

export interface TechStep {
  id: string;
  text: string;
  completed: boolean;
}

export interface TechProduct {
  name: string;
  quantity: string;
}

// Update AiWorkshopInsight to support rich content
export interface AiWorkshopInsight {
  message: string;
  focusMode: string;
  backgroundImage: string;
  steps?: TechStep[];
  productsToUse?: TechProduct[];
  precautions?: string[];
}

export interface DataContextType {
  currentUser: User | null;
  login: (email: string, password?: string) => Promise<boolean | string>;
  loginWithCustomToken: (token: string) => Promise<boolean | string>; // New Method
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean | string>;
  users: User[];
  addUser: (user: User) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  removeUser: (id: string) => void;
  isGhostMode: boolean;
  activeTenantId: string | null;
  impersonateTenant: (tenantId: string) => void;
  exitGhostMode: () => void;
  checkDataAccess: () => boolean;
  appModules: AppModule[];
  rolePermissions: RolePermissions[];
  updateRolePermissions: (role: UserRole, permissions: any[]) => void;
  hasPermission: (page: string, action: 'view' | 'edit') => boolean;
  stockSettings: StockSettings;
  updateStockSettings: (settings: Partial<StockSettings>) => void;
  companyProfile: CompanyProfile;
  updateCompanyProfile: (data: Partial<CompanyProfile>) => void;
  knowledgeBase: KnowledgeBaseItem[];
  addKnowledgeBaseItem: (item: KnowledgeBaseItem) => void;
  removeKnowledgeBaseItem: (id: string) => void;
  customers: Customer[];
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, data: Partial<Customer>) => void;
  getCustomerRank: (id: string) => string;
  services: ServiceCatalogItem[];
  addService: (service: ServiceCatalogItem) => void;
  updateService: (id: string, data: Partial<ServiceCatalogItem>) => void;
  products: ProductCatalogItem[];
  addProduct: (product: ProductCatalogItem) => void;
  updateProduct: (id: string, data: Partial<ProductCatalogItem>) => void;
  invoices: InvoiceData[];
  addInvoice: (invoice: InvoiceData) => void;
  updateInvoice: (id: string, data: Partial<InvoiceData>) => void;
  bookInvoice: (invoice: InvoiceData) => void;
  vendorInvoices: VendorInvoice[];
  addVendorInvoice: (invoice: VendorInvoice) => void;
  fixedCosts: FixedCost[];
  addFixedCost: (cost: FixedCost) => void;
  removeFixedCost: (id: string) => void;
  planningSlots: PlanningSlot[];
  addPlanningSlot: (slot: PlanningSlot) => void;
  updatePlanningSlot: (id: string, data: Partial<PlanningSlot>) => void;
  workshopInsight: AiWorkshopInsight | null;
  calls: CallLog[];
  addCall: (call: CallLog) => void;
  updateCall: (id: number, data: Partial<CallLog>) => void;
  removeCall: (id: number) => void;
  emails: EmailMessage[];
  addEmail: (email: EmailMessage) => void;
  updateEmail: (id: string, data: Partial<EmailMessage>) => void;
  tenants: Tenant[];
  addTenant: (tenant: Tenant) => void;
  updateTenant: (id: string, data: Partial<Tenant>) => void;
  createTenantAdmin: (tenantId: string, email: string) => Promise<string>; // Returns status string
  saasPages: SaasLandingPage[];
  addSaasPage: (page: SaasLandingPage) => void;
  updateSaasPage: (id: string, data: Partial<SaasLandingPage>) => void;
  removeSaasPage: (id: string) => void;
  accountingEntries: AccountingEntry[];
  addAccountingEntry: (entry: AccountingEntry) => void;
  chartOfAccounts: AccountingAccount[];
  workflows: TenantWorkflow[];
  saveWorkflow: (wf: TenantWorkflow) => void;
  executeWorkflowSimulation: (wf: TenantWorkflow) => Promise<WorkflowRunLog>;
}
