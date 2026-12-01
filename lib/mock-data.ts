
export const INTEGRATED_APPS = [
  { name: "SAP S/4HANA", category: "ERP", status: "Synced", protocol: "SQL (Relational)" },
  { name: "Salesforce CRM", category: "CRM", status: "Synced", protocol: "REST (Object)" },
  { name: "Rockwell FactoryTalk", category: "MES", status: "Synced", protocol: "Structured Driver" }
];

export const MOCK_RECORDS = [
  { id: "1", name: "Production Order 7812", apps: ["SAP", "Rockwell"], status: "In Progress", progress: 65, updatedAt: "2h ago" },
  { id: "2", name: "Lead Engagement: Acme Corp", apps: ["Salesforce"], status: "Qualified", progress: 80, updatedAt: "15m ago" },
  { id: "3", name: "Supplier Sync: PO-45892", apps: ["SAP", "Salesforce"], status: "Awaiting Approval", progress: 20, updatedAt: "1h ago" },
  { id: "4", name: "Line 4 Telemetry Update", apps: ["Rockwell"], status: "Synced", progress: 100, updatedAt: "5m ago" },
];

export const MOCK_APPROVALS = [
  { 
    id: "APP-992", 
    requester: "John Smith", 
    action: "Update SAP Material Price: MAT-990", 
    system: "SAP S/4HANA", 
    risk: "Medium", 
    timestamp: "10 mins ago",
    data: { oldVal: "$45.00", newVal: "$48.50" }
  },
  { 
    id: "APP-995", 
    requester: "Sarah Lane", 
    action: "Bulk Lead Assignment (50 records)", 
    system: "Salesforce CRM", 
    risk: "High", 
    timestamp: "45 mins ago",
    data: { batchSize: 50, targetOwner: "Regional_Sales_Team" }
  },
  { 
    id: "APP-998", 
    requester: "System Auto", 
    action: "FactoryTalk Threshold Override: Line 2", 
    system: "Rockwell FactoryTalk", 
    risk: "Critical", 
    timestamp: "1 hour ago",
    data: { parameter: "Pressure_Limit", old: 450, new: 550 }
  }
];

export const MOCK_INSIGHTS = [
  {
    id: "INS-1",
    title: "Supplier Latency Correlation",
    description: "AI detected a 15% delay spike in SAP procurement correlated with FactoryTalk downtime logs.",
    impact: "High",
    category: "SCM Strategy"
  },
  {
    id: "INS-2",
    title: "CRM Engagement Peak",
    description: "Salesforce activity shows highest conversion rates when MES production logs report zero downtime.",
    impact: "Medium",
    category: "Revenue Operations"
  }
];

export const MOCK_CHART_DATA = [
  { name: 'Jan', activeTasks: 120, completedTasks: 80, integrations: 3 },
  { name: 'Feb', activeTasks: 150, completedTasks: 110, integrations: 3 },
  { name: 'Mar', activeTasks: 180, completedTasks: 220, integrations: 3 },
  { name: 'Apr', activeTasks: 210, completedTasks: 190, integrations: 3 },
  { name: 'May', activeTasks: 240, completedTasks: 280, integrations: 3 },
  { name: 'Jun', activeTasks: 270, completedTasks: 310, integrations: 3 },
];
