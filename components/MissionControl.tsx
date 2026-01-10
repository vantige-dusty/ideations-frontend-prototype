import React, { useState, useEffect } from 'react';

// --- Mock Data Types & Data ---
type FileType = 'folder' | 'pdf' | 'doc' | 'image' | 'data' | 'sheet';

interface FileNode {
  id: string;
  name: string;
  type: FileType;
  size?: string;
  date?: string;
  children?: FileNode[];
}

const mockFileSystem: FileNode = {
  id: 'root',
  name: 'Root',
  type: 'folder',
  children: [
    {
      id: 'fcs',
      name: 'FCS Mechanical',
      type: 'folder',
      date: 'Oct 24, 2023',
      children: [
        {
          id: 'mr',
          name: 'Market Research',
          type: 'folder',
          date: 'Oct 22, 2023',
          children: [
            { id: 'bi', name: 'Business Intelligence - FCS', type: 'doc', size: '2.4 MB', date: 'Oct 12' },
            { id: 'ia', name: 'Instagram Analysis', type: 'data', size: '1.1 MB', date: 'Oct 14' },
            { id: 'br', name: 'Business Reviews', type: 'sheet', size: '840 KB', date: 'Oct 15' },
            { id: 'pa', name: 'Property Analysis', type: 'pdf', size: '3.2 MB', date: 'Oct 18' },
          ]
        },
        {
          id: 'ss',
          name: 'Sales Strategy',
          type: 'folder',
          date: 'Oct 23, 2023',
          children: [
            { id: 'pm', name: 'Personalized Messaging', type: 'doc', size: '45 KB', date: 'Oct 20' },
            { id: 'dc', name: 'Drip Campaign', type: 'folder', date: 'Oct 21', children: [] },
            { id: 'cmd', name: 'Challenger Methodology Deck', type: 'pdf', size: '15 MB', date: 'Oct 21' },
          ]
        },
        {
            id: 'fin',
            name: 'Financials',
            type: 'folder',
            date: 'Oct 24, 2023',
            children: [
                { id: 'pl', name: 'P&L 2022-2023', type: 'sheet', size: '4.5 MB', date: 'Oct 24'},
                { id: 'bs', name: 'Balance Sheet', type: 'sheet', size: '2.1 MB', date: 'Oct 24'},
            ]
        }
      ]
    },
    {
      id: 'datasets',
      name: 'Datasets',
      type: 'folder',
      date: 'Jan 15, 2023',
      children: [
        { id: 'census', name: 'US Census 2023 - TX', type: 'data', size: '1.2 GB', date: 'Jan 15' },
        { id: 'cre', name: 'Commercial Real Estate Listings', type: 'data', size: '450 MB', date: 'Oct 01' },
        { id: 'comp', name: 'Competitor Database', type: 'sheet', size: '12 MB', date: 'Sep 15' },
      ]
    },
    {
      id: 'config',
      name: 'Global Configs',
      type: 'folder',
      date: 'Aug 01, 2023',
      children: [
          { id: 'ag', name: 'Agent Prompts', type: 'folder', date: 'Aug 01', children: []},
          { id: 'wk', name: 'Workflow Templates', type: 'folder', date: 'Aug 05', children: []}
      ]
    }
  ]
};

// --- Mock Data for Sources Viewer ---
interface SourceDoc {
    id: string;
    name: string;
    type: 'pdf' | 'transcript' | 'data' | 'web';
    citations: number;
    description: string;
}

const mockSources: SourceDoc[] = [
    { id: 'bp', name: 'FCS Mechanical - Broker Package', type: 'pdf', citations: 3, description: 'Primary CIM document provided by broker.' },
    { id: 'tr', name: 'Owner Call - James McCarthy', type: 'transcript', citations: 5, description: 'Initial screening call transcript.' },
    { id: 'db', name: 'Demographics - 78701', type: 'data', citations: 12, description: 'Census bureau data for target zip code.' },
    { id: 'web', name: 'BergCo Plumbing - Competitor', type: 'web', citations: 2, description: 'Competitor website scrape.' },
];

const mockTranscript = [
    { speaker: 'James', time: '00:01', text: "We've been operating in Cowboy Hat for about 15 years now." },
    { speaker: 'Agent', time: '00:02', text: "And how has the revenue trajectory looked over the last 3 years?" },
    { speaker: 'James', time: '00:03', text: "Steady growth, mostly. We hit a snag in '21 with supply chain, but '22 was our best year." },
    { speaker: 'Agent', time: '00:04', text: "The CIM mentions a dip in EBITDA margins. Can you elaborate?" },
    { speaker: 'James', time: '00:05', text: "Yeah, we invested heavily in a new fleet. Bought 5 new vans cash." },
    { speaker: 'Agent', time: '00:06', text: "Understood. That explains the CapEx spike in Q3." },
];

// --- Decision Types ---
interface Decision {
    id: string;
    priority: 'P0' | 'P1' | 'P2' | 'P3';
    title: string;
    description: string;
    time: string;
    status: 'pending' | 'approved' | 'rejected';
    notes?: string;
    agentName?: string;
}

const initialDecisions: Decision[] = [
    {
        id: 'd1',
        priority: 'P0',
        title: 'Broker CIM Does Not Match Financial Predictions',
        description: 'Business Model Analyst predicts this business should be 15-20% more profitable given location demographics and HVAC niche — CIM financials may be understated or operational inefficiencies exist.',
        time: '2h',
        status: 'pending',
        agentName: 'Financial Agent'
    },
    {
        id: 'd2',
        priority: 'P1',
        title: 'Customer Reviews Indicate Understaffing',
        description: 'SWOT analysis detected recurring complaints about response times and scheduling delays — pattern matches Business Model Analyst prediction of suboptimal labor allocation.',
        time: '14m',
        status: 'pending',
        agentName: 'Research Agent'
    },
    {
        id: 'd3',
        priority: 'P2',
        title: 'Run CAC Analysis Workflow',
        description: 'Request to analyze customer acquisition cost current state vs desired state — includes social media performance, SEO rankings, and website conversion effectiveness.',
        time: '1h',
        status: 'pending',
        agentName: 'Marketing Agent'
    },
    {
        id: 'd4',
        priority: 'P3',
        title: 'Problematic Employee Detected in Reviews',
        description: 'Risk Agent identified negative customer comments mentioning specific technician by name — determine if employee is still with company and assess incident history.',
        time: '3h',
        status: 'pending',
        agentName: 'Risk Agent'
    }
];

// --- Task Management Types ---
interface TaskAssignee {
    name: string;
    type: 'user' | 'ai';
    avatar?: string;
    role?: string;
}

interface WorkflowTask {
    id: string;
    title: string;
    assignee: TaskAssignee;
    status: 'pending' | 'in-progress' | 'completed' | 'error' | 'review';
    progress?: number;
    outputLink?: string;
    completedAt?: string;
    description?: string;
}

interface WorkflowPhase {
    id: string;
    title: string;
    status: 'pending' | 'active' | 'completed';
    progress: number;
    tasks: WorkflowTask[];
}

const workflowData: WorkflowPhase[] = [
    {
        id: 'p1',
        title: 'Prequalification',
        status: 'active',
        progress: 85,
        tasks: [
            {
                id: 't1',
                title: 'Pull owner LinkedIn profile',
                assignee: { name: 'Mingo', type: 'user', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk' },
                status: 'completed',
                completedAt: 'Yesterday',
            },
            {
                id: 't2',
                title: 'Assess management team background',
                assignee: { name: 'Research Agent', type: 'ai', role: 'Background Check' },
                status: 'pending',
                description: 'Verify criminal and financial history of key principals.'
            },
            {
                id: 't3',
                title: 'Identify key deal risks',
                assignee: { name: 'Risk Analyst', type: 'ai', role: 'Risk Assessment' },
                status: 'pending',
            }
        ]
    },
    {
        id: 'p2',
        title: 'Market Research',
        status: 'completed',
        progress: 100,
        tasks: [
             {
                id: 't4',
                title: 'Compile business intelligence report',
                assignee: { name: 'Analyst_Agent_01', type: 'ai', role: 'BI Specialist' },
                status: 'completed',
                completedAt: '10:45 AM',
                outputLink: 'Business Intelligence Report'
            },
            {
                id: 't5',
                title: 'Run SWOT analysis on reviews',
                assignee: { name: 'SWOT Analyst', type: 'ai', role: 'Sentiment Analysis' },
                status: 'completed',
                completedAt: '10:46 AM',
                outputLink: 'SWOT Analysis Doc'
            },
            {
                id: 't6',
                title: 'Social Media Performance - Facebook',
                assignee: { name: 'Social Media Analyst', type: 'ai', role: 'Marketing Ops' },
                status: 'completed',
                completedAt: '10:47 AM',
            },
             {
                id: 't7',
                title: 'Social Media Performance - Instagram',
                assignee: { name: 'Social Media Analyst', type: 'ai', role: 'Marketing Ops' },
                status: 'error',
                description: 'API Rate Limit Exceeded. Auto-retry scheduled.'
            }
        ]
    },
    {
        id: 'p3',
        title: 'Financial Analysis',
        status: 'active',
        progress: 45,
        tasks: [
            {
                id: 't8',
                title: 'Review CIM financials',
                assignee: { name: 'Financial Agent', type: 'ai', role: 'CPA Bot' },
                status: 'completed',
                completedAt: '10:30 AM'
            },
            {
                id: 't9',
                title: 'Financial Variance Analysis',
                assignee: { name: 'Financial Agent', type: 'ai', role: 'CPA Bot' },
                status: 'completed',
                completedAt: '10:48 AM',
                outputLink: 'Variance Report'
            },
             {
                id: 't10',
                title: 'Review Sentiment to Revenue Correlation',
                assignee: { name: 'Orchestrator', type: 'ai', role: 'System' },
                status: 'in-progress',
                progress: 62,
                description: 'Cross-referencing Yelp dates with daily revenue sheets.'
            },
             {
                id: 't11',
                title: 'Verify forensic accounting audit',
                assignee: { name: 'Mingo', type: 'user', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk' },
                status: 'pending',
                description: 'Awaiting decision approval on CIM mismatch.'
            }
        ]
    },
     {
        id: 'p4',
        title: 'Real Estate Analysis',
        status: 'completed',
        progress: 100,
        tasks: [
             {
                id: 't12',
                title: 'Property Analysis 8921 Commercial',
                assignee: { name: 'Risk Agent', type: 'ai', role: 'Property Analyst' },
                status: 'completed',
                completedAt: '10:52 AM',
                outputLink: 'Property Report'
            }
        ]
    },
    {
        id: 'p5',
        title: 'Sales Strategy',
        status: 'pending',
        progress: 0,
        tasks: [
             {
                id: 't13',
                title: 'Draft personalized outreach sequence',
                assignee: { name: 'Mingo', type: 'user', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk' },
                status: 'pending',
            },
            {
                id: 't14',
                title: 'Create challenger methodology deck',
                assignee: { name: 'Strategy Agent', type: 'ai', role: 'Sales Coach' },
                status: 'pending',
            }
        ]
    }
];


// --- Helper Functions ---
const getIconForType = (type: FileType | string) => {
    switch (type) {
        case 'folder': return { icon: 'folder', color: '#F5A623' }; // Amber
        case 'pdf': return { icon: 'picture_as_pdf', color: '#E57373' }; // Red
        case 'doc': return { icon: 'description', color: '#4A90E2' }; // Blue
        case 'sheet': return { icon: 'table_chart', color: '#6B9E78' }; // Green
        case 'data': return { icon: 'dataset', color: '#9370DB' }; // Purple
        case 'image': return { icon: 'image', color: '#40E0D0' }; // Teal
        case 'transcript': return { icon: 'subtitles', color: '#FF7F50' }; // Coral
        case 'web': return { icon: 'public', color: '#5B8FA8' }; // Blue/Grey
        default: return { icon: 'insert_drive_file', color: '#9CA3AF' }; // Grey
    }
};

const getPriorityStyles = (p: string) => {
    switch(p) {
        case 'P0': return { 
            border: 'bg-[#C9524A]', 
            badgeBg: 'bg-[#C9524A]/15', 
            badgeText: 'text-[#C9524A]',
            timeText: 'text-[#C9524A]'
        };
        case 'P1': return { 
            border: 'bg-[#C9A052]', 
            badgeBg: 'bg-[#C9A052]/15', 
            badgeText: 'text-[#996E2A]',
            timeText: 'text-[#996E2A]'
        };
        case 'P2': return { 
            border: 'bg-[#5B8FA8]', 
            badgeBg: 'bg-[#5B8FA8]/15', 
            badgeText: 'text-[#3D6A7A]',
            timeText: 'text-[#3D6A7A]'
        };
        case 'P3': return { 
            border: 'bg-[#1a1a1a]/20', 
            badgeBg: 'bg-[#1a1a1a]/[0.08]', 
            badgeText: 'text-[#1a1a1a]/60',
            timeText: 'text-[#1a1a1a]/40'
        };
        default: return { 
            border: 'bg-gray-400', 
            badgeBg: 'bg-gray-100', 
            badgeText: 'text-gray-600',
            timeText: 'text-gray-400'
        };
    }
}

// --- Components ---

const FileExplorer: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [currentPath, setCurrentPath] = useState<FileNode[]>([mockFileSystem]);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const currentFolder = currentPath[currentPath.length - 1];

    const handleNavigate = (node: FileNode) => {
        if (node.type === 'folder') {
            setCurrentPath([...currentPath, node]);
            setSelectedIds(new Set());
        } else {
            const newSelected = new Set(selectedIds);
            if (newSelected.has(node.id)) {
                newSelected.delete(node.id);
            } else {
                newSelected.add(node.id);
            }
            setSelectedIds(newSelected);
        }
    };

    const handleBreadcrumbClick = (index: number) => {
        setCurrentPath(currentPath.slice(0, index + 1));
        setSelectedIds(new Set());
    };

    const handleAction = (action: string) => {
        console.log(`Action triggered: ${action}`);
    };

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/25 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={onClose}
        >
            <div 
                className="w-[85vw] h-[85vh] bg-background-panel-light rounded-md shadow-2xl flex flex-col overflow-hidden border border-border-light"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header / Toolbar */}
                <div className="h-14 border-b border-border-light flex items-center px-4 justify-between bg-background-light shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded-md bg-primary-accent/10 flex items-center justify-center text-primary-accent">
                                <span className="material-symbols-outlined">folder_open</span>
                            </div>
                            <span className="font-semibold text-lg text-text-dark">Workspace Explorer</span>
                        </div>
                        <div className="h-6 w-[1px] bg-border-light mx-2"></div>
                        {/* Actions */}
                        <div className="flex items-center gap-1">
                            <button className="p-1.5 rounded-md hover:bg-black/5 text-text-muted-light hover:text-text-dark disabled:opacity-30 transition-colors" title="Copy" onClick={() => handleAction('copy')} disabled={selectedIds.size === 0}>
                                <span className="material-symbols-outlined text-[20px]">content_copy</span>
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-black/5 text-text-muted-light hover:text-text-dark disabled:opacity-30 transition-colors" title="Move" onClick={() => handleAction('move')} disabled={selectedIds.size === 0}>
                                <span className="material-symbols-outlined text-[20px]">drive_file_move</span>
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-black/5 text-text-muted-light hover:text-text-dark disabled:opacity-30 transition-colors" title="Delete" onClick={() => handleAction('delete')} disabled={selectedIds.size === 0}>
                                <span className="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                         <div className="flex items-center bg-white border border-border-light rounded-sm p-1 shadow-sm">
                            <button 
                                onClick={() => setViewMode('grid')}
                                className={`p-1 rounded-sm ${viewMode === 'grid' ? 'bg-black/5 text-text-dark' : 'text-text-muted-light hover:text-text-dark'} transition-colors`}
                            >
                                <span className="material-symbols-outlined text-[20px]">grid_view</span>
                            </button>
                            <button 
                                onClick={() => setViewMode('list')}
                                className={`p-1 rounded-sm ${viewMode === 'list' ? 'bg-black/5 text-text-dark' : 'text-text-muted-light hover:text-text-dark'} transition-colors`}
                            >
                                <span className="material-symbols-outlined text-[20px]">view_list</span>
                            </button>
                        </div>
                        <div className="relative">
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 material-symbols-outlined text-[18px] text-text-muted-light">search</span>
                            <input type="text" placeholder="Search files..." className="pl-9 pr-4 py-1.5 text-sm bg-white border border-border-light rounded-sm focus:ring-1 focus:ring-primary-accent outline-none w-64 shadow-sm" />
                        </div>
                        <button onClick={onClose} className="ml-2 p-2 rounded-md hover:bg-black/5 text-text-muted-light hover:text-text-dark transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar Tree */}
                    <div className="w-64 border-r border-border-light bg-background-light/50 overflow-y-auto p-3 flex-shrink-0">
                         <div className="text-[10px] font-bold text-text-muted-light uppercase tracking-wider mb-2 px-2">Folders</div>
                         <TreeItem node={mockFileSystem} currentPath={currentPath} onNavigate={(n) => {
                             if(n.type === 'folder') setCurrentPath([mockFileSystem, n]);
                         }} />
                    </div>

                    {/* File View */}
                    <div className="flex-1 flex flex-col bg-background-panel-light">
                        {/* Breadcrumbs */}
                        <div className="h-10 flex items-center px-4 border-b border-border-light/50 text-sm">
                            {currentPath.map((node, index) => (
                                <React.Fragment key={node.id}>
                                    {index > 0 && <span className="material-symbols-outlined text-[16px] text-text-muted-light mx-1">chevron_right</span>}
                                    <button 
                                        onClick={() => handleBreadcrumbClick(index)}
                                        className={`hover:bg-black/5 px-2 py-0.5 rounded-md transition-colors ${index === currentPath.length - 1 ? 'font-semibold text-text-dark' : 'text-text-muted-light hover:text-text-dark'}`}
                                    >
                                        {node.name}
                                    </button>
                                </React.Fragment>
                            ))}
                        </div>

                        {/* Files Area */}
                        <div className="flex-1 overflow-y-auto p-4" onClick={() => setSelectedIds(new Set())}>
                            {currentFolder.children && currentFolder.children.length > 0 ? (
                                <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-[repeat(auto-fill,minmax(120px,1fr))]' : 'grid-cols-1'}`}>
                                    {currentFolder.children.map((child) => {
                                        const { icon, color } = getIconForType(child.type);
                                        const isSelected = selectedIds.has(child.id);
                                        
                                        return (
                                            <div 
                                                key={child.id}
                                                onClick={(e) => { e.stopPropagation(); handleNavigate(child); }}
                                                className={`
                                                    group relative cursor-pointer rounded-md border transition-all duration-200
                                                    ${viewMode === 'grid' 
                                                        ? 'aspect-[4/5] flex flex-col items-center justify-center p-4 gap-3 text-center hover:bg-black/[0.02]' 
                                                        : 'flex items-center p-3 gap-4 hover:bg-black/[0.02] h-14'
                                                    }
                                                    ${isSelected ? 'bg-primary-accent/5 border-primary-accent ring-1 ring-primary-accent' : 'bg-white border-transparent hover:border-border-light'}
                                                `}
                                            >
                                                <div className={`${viewMode === 'grid' ? 'w-12 h-12' : 'w-10 h-10'} flex items-center justify-center rounded-md ${child.type === 'folder' ? 'bg-[#F5A623]/10' : 'bg-black/[0.03]'}`}>
                                                    <span className="material-symbols-outlined" style={{ color: color, fontSize: viewMode === 'grid' ? '32px' : '24px' }}>{icon}</span>
                                                </div>
                                                
                                                <div className={`flex flex-col ${viewMode === 'grid' ? 'w-full' : 'flex-1 items-start'}`}>
                                                    <span className={`text-sm font-medium text-text-dark truncate w-full ${viewMode === 'grid' ? '' : 'text-left'}`}>
                                                        {child.name}
                                                    </span>
                                                    <div className="flex items-center gap-2 text-[10px] text-text-muted-light mt-0.5">
                                                        <span>{child.date}</span>
                                                        {child.size && viewMode === 'list' && (
                                                            <>
                                                                <span>•</span>
                                                                <span>{child.size}</span>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>

                                                {child.size && viewMode === 'grid' && (
                                                     <span className="text-[10px] text-text-muted-light">{child.size}</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-text-muted-light opacity-50 select-none">
                                    <span className="material-symbols-outlined text-[48px] mb-2">folder_open</span>
                                    <span>Empty Folder</span>
                                </div>
                            )}
                        </div>
                         {/* Status Bar */}
                         <div className="h-8 border-t border-border-light bg-background-light flex items-center px-4 justify-between text-[11px] text-text-muted-light shrink-0">
                            <span>{currentFolder.children?.length || 0} items</span>
                            <span>{selectedIds.size > 0 ? `${selectedIds.size} selected` : ''}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SourcesViewer: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [openTabs, setOpenTabs] = useState<string[]>(['bp', 'tr']);
    const [activeTab, setActiveTab] = useState<string>('bp');

    const activeDoc = mockSources.find(s => s.id === activeTab);

    const handleOpenDoc = (id: string) => {
        if (!openTabs.includes(id)) {
            setOpenTabs([...openTabs, id]);
        }
        setActiveTab(id);
    };

    const handleCloseTab = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const newTabs = openTabs.filter(t => t !== id);
        setOpenTabs(newTabs);
        if (activeTab === id && newTabs.length > 0) {
            setActiveTab(newTabs[newTabs.length - 1]);
        } else if (newTabs.length === 0) {
            setActiveTab('');
        }
    };

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/25 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={onClose}
        >
            <div 
                className="w-[90vw] h-[90vh] bg-background-panel-light rounded-md shadow-2xl flex overflow-hidden border border-border-light"
                onClick={(e) => e.stopPropagation()}
            >
                
                {/* Left Sidebar: Source List */}
                <div className="w-72 bg-background-light/50 border-r border-border-light flex flex-col">
                    <div className="h-14 border-b border-border-light flex items-center px-4 shrink-0 bg-background-light">
                        <span className="font-semibold text-text-dark">Source Lineage</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-1">
                        {mockSources.map(doc => {
                            const { icon, color } = getIconForType(doc.type);
                            const isActive = activeTab === doc.id;
                            return (
                                <div 
                                    key={doc.id}
                                    onClick={() => handleOpenDoc(doc.id)}
                                    className={`group flex flex-col p-2.5 rounded-md cursor-pointer transition-colors border-l-2 ${isActive ? 'bg-white border-l-primary-accent border-y border-r border-border-light/50' : 'border-l-transparent hover:bg-black/5 border-y border-r border-transparent'}`}
                                >
                                    <div className="flex items-center gap-3 mb-1">
                                        <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${isActive ? 'bg-black/5' : 'bg-white'}`}>
                                             <span className="material-symbols-outlined" style={{ color: color, fontSize: '20px' }}>{icon}</span>
                                        </div>
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm font-medium text-text-dark truncate leading-tight">{doc.name}</span>
                                            <span className="text-[10px] text-text-muted-light mt-0.5">{doc.citations} citations</span>
                                        </div>
                                    </div>
                                    <div className="text-[11px] text-text-muted-light leading-snug pl-[44px] opacity-80 line-clamp-2">
                                        {doc.description}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Main Content: Tabs & Viewer */}
                <div className="flex-1 flex flex-col min-w-0 bg-background-panel-light relative">
                    {/* Header Controls */}
                    <div className="h-10 bg-background-light border-b border-border-light flex items-end px-2 space-x-1 shrink-0 overflow-x-auto custom-scrollbar">
                        {openTabs.map(tabId => {
                            const doc = mockSources.find(s => s.id === tabId);
                            if (!doc) return null;
                            const isActive = activeTab === tabId;
                            const { icon, color } = getIconForType(doc.type);
                            
                            return (
                                <div 
                                    key={tabId}
                                    onClick={() => setActiveTab(tabId)}
                                    className={`
                                        group relative flex items-center gap-2 pl-3 pr-2 py-2 rounded-t-md text-xs font-medium cursor-pointer select-none transition-colors min-w-[140px] max-w-[200px]
                                        ${isActive ? 'bg-background-panel-light text-text-dark shadow-sm z-10' : 'text-text-muted-light hover:bg-black/5 hover:text-text-dark'}
                                    `}
                                >
                                    <span className="material-symbols-outlined shrink-0" style={{ color: isActive ? color : undefined, fontSize: '16px', opacity: isActive ? 1 : 0.7 }}>{icon}</span>
                                    <span className="truncate flex-1">{doc.name}</span>
                                    <button 
                                        onClick={(e) => handleCloseTab(tabId, e)}
                                        className="p-0.5 rounded-full hover:bg-black/10 text-text-muted-light opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <span className="material-symbols-outlined text-[14px]">close</span>
                                    </button>
                                    {isActive && <div className="absolute bottom-[-1px] left-0 right-0 h-1 bg-background-panel-light"></div>}
                                </div>
                            );
                        })}
                    </div>

                    {/* Toolbar */}
                    <div className="h-10 border-b border-border-light flex items-center justify-between px-4 shrink-0 bg-white">
                        <div className="flex items-center gap-2 text-text-muted-light text-xs">
                             <button className="flex items-center gap-1 hover:text-text-dark transition-colors" title="Zoom In"><span className="material-symbols-outlined text-[18px]">zoom_in</span></button>
                             <button className="flex items-center gap-1 hover:text-text-dark transition-colors" title="Zoom Out"><span className="material-symbols-outlined text-[18px]">zoom_out</span></button>
                             <div className="h-4 w-[1px] bg-border-light mx-1"></div>
                             <button className="flex items-center gap-1 hover:text-text-dark transition-colors" title="Find in Doc"><span className="material-symbols-outlined text-[18px]">search</span></button>
                        </div>
                         <div className="flex items-center gap-3">
                             <div className="flex items-center gap-1.5 px-2 py-1 rounded-sm bg-orange-50 text-orange-600 text-[11px] font-medium border border-orange-100">
                                <span className="material-symbols-outlined text-[14px]">link</span>
                                Linked to Project
                             </div>
                         </div>
                    </div>

                    {/* Content Viewport */}
                    <div className="flex-1 overflow-auto bg-agent-bg p-8 relative">
                        {activeDoc ? (
                            <div className="max-w-4xl mx-auto bg-white min-h-full shadow-sm border border-border-light p-8 rounded-sm">
                                {activeDoc.type === 'pdf' && (
                                    <div className="flex flex-col gap-6">
                                        <div className="w-full h-4 bg-gray-100 mb-4 rounded-sm animate-pulse"></div>
                                        <div className="w-3/4 h-4 bg-gray-100 mb-8 rounded-sm animate-pulse"></div>
                                        <div className="grid grid-cols-2 gap-4 mb-8">
                                            <div className="h-32 bg-gray-50 border border-dashed border-gray-200 rounded-sm flex items-center justify-center text-text-muted-light text-sm">Chart Placeholder</div>
                                            <div className="space-y-2">
                                                <div className="w-full h-3 bg-gray-100 rounded-sm"></div>
                                                <div className="w-full h-3 bg-gray-100 rounded-sm"></div>
                                                <div className="w-5/6 h-3 bg-gray-100 rounded-sm"></div>
                                                <div className="w-full h-3 bg-gray-100 rounded-sm"></div>
                                            </div>
                                        </div>
                                        <div className="w-full h-64 bg-gray-50 border border-gray-100 rounded-sm flex items-center justify-center flex-col gap-2">
                                            <span className="material-symbols-outlined text-[48px] text-gray-300">picture_as_pdf</span>
                                            <span className="text-text-muted-light text-sm">PDF Content Viewer Mock</span>
                                        </div>
                                    </div>
                                )}
                                {activeDoc.type === 'transcript' && (
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-bold text-text-dark border-b border-border-light pb-4 mb-4">{activeDoc.name}</h2>
                                        {mockTranscript.map((line, i) => (
                                            <div key={i} className="flex gap-4 group">
                                                <div className="w-16 shrink-0 text-right text-xs text-text-muted-light font-mono pt-1">{line.time}</div>
                                                <div className="flex-1">
                                                    <div className="text-xs font-bold text-text-dark mb-0.5">{line.speaker}</div>
                                                    <p className="text-sm text-text-dark leading-relaxed">{line.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {activeDoc.type === 'data' && (
                                    <div className="space-y-4">
                                        <h2 className="text-xl font-bold text-text-dark border-b border-border-light pb-4 mb-4">Data Preview: {activeDoc.name}</h2>
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full text-sm text-left">
                                                <thead className="bg-gray-50 text-xs uppercase font-medium text-text-muted-light">
                                                    <tr>
                                                        <th className="px-4 py-2">Zip Code</th>
                                                        <th className="px-4 py-2">Population</th>
                                                        <th className="px-4 py-2">Growth (YoY)</th>
                                                        <th className="px-4 py-2">Avg. Income</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    <tr><td className="px-4 py-2 font-mono">78701</td><td className="px-4 py-2">42,000</td><td className="px-4 py-2 text-green-600">+5.2%</td><td className="px-4 py-2">$120,000</td></tr>
                                                    <tr><td className="px-4 py-2 font-mono">78702</td><td className="px-4 py-2">28,500</td><td className="px-4 py-2 text-green-600">+8.1%</td><td className="px-4 py-2">$95,000</td></tr>
                                                    <tr><td className="px-4 py-2 font-mono">78703</td><td className="px-4 py-2">15,200</td><td className="px-4 py-2 text-green-600">+1.5%</td><td className="px-4 py-2">$180,000</td></tr>
                                                    <tr><td className="px-4 py-2 font-mono">78704</td><td className="px-4 py-2">35,000</td><td className="px-4 py-2 text-green-600">+3.2%</td><td className="px-4 py-2">$105,000</td></tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                                {activeDoc.type === 'web' && (
                                    <div className="flex flex-col items-center justify-center h-64 text-text-muted-light">
                                        <span className="material-symbols-outlined text-[48px] mb-2">public</span>
                                        <span>Web Scrape Preview Unavailable</span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-text-muted-light">
                                <span className="material-symbols-outlined text-[64px] opacity-20 mb-4">library_books</span>
                                <p>Select a source to view content</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar: Citations/Lineage Context */}
                 <div className="w-64 bg-white border-l border-border-light flex flex-col">
                     <div className="h-10 border-b border-border-light flex items-center justify-between px-4 shrink-0 bg-background-light/30">
                        <span className="text-xs font-bold uppercase tracking-wider text-text-muted-light">Used In</span>
                        <button 
                            onClick={onClose} 
                            className="p-1.5 rounded-full hover:bg-black/5 text-text-muted-light hover:text-text-dark transition-colors" 
                            title="Close Viewer"
                        >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                    </div>
                    {activeDoc ? (
                         <div className="flex-1 overflow-y-auto p-4">
                            <div className="space-y-4">
                                <div className="border border-border-light rounded-sm p-3 bg-background-light/30">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-primary-accent text-[16px]">article</span>
                                        <span className="text-xs font-semibold text-text-dark">Acquisition Strategy</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex gap-2 text-[11px]">
                                            <span className="text-text-muted-light shrink-0">pg 4</span>
                                            <span className="text-text-dark leading-snug">"Revenue growth in 2022 attributed to..."</span>
                                        </div>
                                         <div className="flex gap-2 text-[11px]">
                                            <span className="text-text-muted-light shrink-0">pg 6</span>
                                            <span className="text-text-dark leading-snug">"CapEx spending correlation..."</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="border border-border-light rounded-sm p-3 bg-background-light/30">
                                     <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-purple-500 text-[16px]">table_chart</span>
                                        <span className="text-xs font-semibold text-text-dark">Financial Model v2</span>
                                    </div>
                                    <div className="text-[11px] text-text-dark leading-snug">
                                        Referenced in <span className="font-mono bg-black/5 px-1 rounded">Growth_Assumptions</span> tab.
                                    </div>
                                </div>
                            </div>
                         </div>
                    ) : (
                         <div className="flex-1 p-4 text-xs text-text-muted-light text-center mt-10">
                            No document selected.
                        </div>
                    )}
                 </div>

            </div>
        </div>
    );
};

// --- Decision Manager Popover ---
const DecisionManager: React.FC<{ 
    decisions: Decision[]; 
    onClose: () => void; 
    onDecision: (id: string, status: 'approved' | 'rejected') => void;
    notes: {[key: string]: string};
    onNoteChange: (id: string, text: string) => void;
}> = ({ decisions, onClose, onDecision, notes, onNoteChange }) => {
    const [view, setView] = useState<'pending' | 'history'>('pending');
    
    const pendingDecisions = decisions.filter(d => d.status === 'pending');
    const historyDecisions = decisions.filter(d => d.status !== 'pending');

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/25 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={onClose}
        >
            <div 
                className="w-[800px] max-w-[90vw] h-[75vh] bg-background-panel-light rounded-md shadow-2xl flex flex-col overflow-hidden border border-border-light"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="h-16 border-b border-border-light flex items-center justify-between px-6 bg-background-light shrink-0">
                    <div>
                        <h2 className="text-lg font-semibold text-text-dark">Decision Deck</h2>
                        <p className="text-xs text-text-muted-light mt-0.5">Review and authorize agent recommendations</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex bg-black/[0.05] p-1 rounded-md">
                            <button 
                                onClick={() => setView('pending')}
                                className={`px-4 py-1.5 text-xs font-medium rounded-sm transition-all ${view === 'pending' ? 'bg-white shadow-sm text-text-dark' : 'text-text-muted-light hover:text-text-dark'}`}
                            >
                                Needs Action ({pendingDecisions.length})
                            </button>
                            <button 
                                onClick={() => setView('history')}
                                className={`px-4 py-1.5 text-xs font-medium rounded-sm transition-all ${view === 'history' ? 'bg-white shadow-sm text-text-dark' : 'text-text-muted-light hover:text-text-dark'}`}
                            >
                                Log
                            </button>
                        </div>
                        <div className="w-[1px] h-6 bg-border-light"></div>
                        <button onClick={onClose} className="p-2 rounded-full hover:bg-black/5 text-text-muted-light hover:text-text-dark transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto bg-background-panel-light">
                    {view === 'pending' ? (
                        pendingDecisions.length > 0 ? (
                            <div className="flex flex-col">
                                {pendingDecisions.map((decision, idx) => {
                                    const styles = getPriorityStyles(decision.priority);
                                    return (
                                        <div 
                                            key={decision.id} 
                                            className={`
                                                flex flex-col gap-4 p-6 border-b border-border-light hover:bg-black/[0.01] transition-colors
                                                relative overflow-hidden
                                            `}
                                        >
                                            {/* Colored accent line on left, similar to command center */}
                                            <div className={`absolute left-0 top-0 bottom-0 w-1 ${styles.border}`}></div>
                                            
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className={`h-5 px-2 rounded-sm flex items-center justify-center shrink-0 border border-current ${styles.badgeBg} ${styles.badgeText}`}>
                                                        <span className="text-[10px] font-bold tracking-wide uppercase">{decision.priority}</span>
                                                    </div>
                                                    <div>
                                                        <h3 className="text-base font-semibold text-text-dark">{decision.title}</h3>
                                                        <div className="flex items-center gap-2 text-xs text-text-muted-light mt-0.5">
                                                            <span className="material-symbols-outlined text-[14px]">smart_toy</span>
                                                            <span>Requested by {decision.agentName}</span>
                                                            <span>•</span>
                                                            <span>{decision.time} ago</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="text-sm text-text-dark leading-relaxed pl-1">
                                                {decision.description}
                                            </div>

                                            <div className="bg-background-light/50 p-4 rounded-sm border border-border-light/50 space-y-3">
                                                <label className="block text-xs font-semibold text-text-muted-light uppercase tracking-wider">Instructions / Rationale</label>
                                                <textarea 
                                                    className="w-full text-sm p-3 rounded-sm bg-white border border-border-light focus:outline-none focus:ring-1 focus:ring-primary-accent/50 min-h-[60px] resize-none shadow-inner"
                                                    placeholder="Add context for your decision or specific instructions for the agent..."
                                                    value={notes[decision.id] || ''}
                                                    onChange={(e) => onNoteChange(decision.id, e.target.value)}
                                                />
                                                <div className="flex gap-3 justify-end pt-2">
                                                    <button 
                                                        onClick={() => onDecision(decision.id, 'rejected')}
                                                        className="px-4 py-2 rounded-sm text-xs font-semibold text-text-dark hover:bg-black/5 transition-colors border border-border-light hover:border-text-muted-light"
                                                    >
                                                        Reject
                                                    </button>
                                                    <button 
                                                        onClick={() => onDecision(decision.id, 'approved')}
                                                        className="px-6 py-2 rounded-sm text-xs font-semibold text-white bg-text-dark hover:bg-black/80 transition-all shadow-sm active:transform active:scale-95"
                                                    >
                                                        Approve Recommendation
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-text-muted-light/60">
                                <span className="material-symbols-outlined text-[64px] mb-4 opacity-50">check_circle</span>
                                <p className="text-lg font-medium">All caught up</p>
                                <p className="text-sm">No pending decisions required</p>
                            </div>
                        )
                    ) : (
                        // History View
                        <div className="flex flex-col">
                            {historyDecisions.length > 0 ? (
                                historyDecisions.map(decision => (
                                    <div key={decision.id} className="p-4 border-b border-border-light opacity-80 hover:opacity-100 transition-opacity">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                 <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-sm ${decision.status === 'approved' ? 'text-green-700 bg-green-50 border border-green-100' : 'text-red-700 bg-red-50 border border-red-100'}`}>
                                                    <span className="material-symbols-outlined text-[12px]">{decision.status === 'approved' ? 'check' : 'close'}</span>
                                                    {decision.status}
                                                </span>
                                                <span className="text-sm font-semibold text-text-dark">{decision.title}</span>
                                            </div>
                                            <span className="text-xs text-text-muted-light">{decision.time}</span>
                                        </div>
                                        {decision.notes && (
                                            <div className="mt-2 text-sm text-text-dark/80 italic pl-3 border-l-2 border-border-light py-0.5">
                                                "{decision.notes}"
                                            </div>
                                        )}
                                        <div className="mt-2 text-xs text-text-muted-light flex gap-2">
                                            <span>Original Priority: {decision.priority}</span>
                                            <span>•</span>
                                            <span>Agent: {decision.agentName}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-text-muted-light/60">
                                    <span className="material-symbols-outlined text-[64px] mb-4 opacity-50">history</span>
                                    <p className="text-lg font-medium">No decision history</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Task Manager Component ---
const TaskManager: React.FC<{ 
    workflow: WorkflowPhase[];
    onClose: () => void;
}> = ({ workflow, onClose }) => {
    return (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/25 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={onClose}
        >
            <div 
                className="w-[800px] max-w-[90vw] h-[80vh] bg-background-panel-light rounded-md shadow-2xl flex flex-col overflow-hidden border border-border-light"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="h-16 border-b border-border-light flex items-center justify-between px-6 bg-background-light shrink-0">
                    <div>
                        <h2 className="text-lg font-semibold text-text-dark">Workflow Status</h2>
                        <p className="text-xs text-text-muted-light mt-0.5">Track progress across agentic workflows</p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-black/5 text-text-muted-light hover:text-text-dark transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto bg-background-panel-light p-6 space-y-8">
                     {workflow.map(phase => (
                         <div key={phase.id} className="space-y-3">
                             <div className="flex items-center justify-between">
                                 <div className="flex items-center gap-2">
                                     {phase.status === 'completed' && <span className="material-symbols-outlined text-green-600 text-[20px]">check_circle</span>}
                                     {phase.status === 'active' && <span className="material-symbols-outlined text-blue-600 text-[20px] animate-pulse">radio_button_checked</span>}
                                     {phase.status === 'pending' && <span className="material-symbols-outlined text-gray-400 text-[20px]">radio_button_unchecked</span>}
                                     <h3 className={`text-sm font-semibold ${phase.status === 'active' ? 'text-text-dark' : 'text-text-muted-light'}`}>{phase.title}</h3>
                                 </div>
                                 <span className="text-xs font-mono text-text-muted-light">{phase.progress}%</span>
                             </div>
                             
                             {/* Progress Bar */}
                             <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden mb-2">
                                 <div className={`h-full rounded-full transition-all duration-500 ease-out ${phase.status === 'completed' ? 'bg-green-500' : phase.status === 'active' ? 'bg-blue-500' : 'bg-gray-300'}`} style={{ width: `${phase.progress}%` }}></div>
                             </div>

                             {/* Tasks */}
                             <div className="grid gap-2 pl-3 border-l border-border-light ml-2.5">
                                 {phase.tasks.map(task => (
                                     <div key={task.id} className="flex flex-col p-3 rounded-md bg-white border border-border-light shadow-sm hover:shadow-md transition-shadow group">
                                         <div className="flex items-start justify-between">
                                             <div className="flex items-start gap-3">
                                                 <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center ${task.status === 'completed' ? 'bg-green-100 text-green-700' : task.status === 'in-progress' ? 'text-blue-600' : task.status === 'error' ? 'text-red-600' : 'text-gray-300'}`}>
                                                     {task.status === 'completed' && <span className="material-symbols-outlined text-[14px]">check</span>}
                                                     {task.status === 'in-progress' && <span className="material-symbols-outlined text-[14px] animate-spin">progress_activity</span>}
                                                     {task.status === 'error' && <span className="material-symbols-outlined text-[14px]">priority_high</span>}
                                                     {task.status === 'pending' && <span className="material-symbols-outlined text-[14px]">radio_button_unchecked</span>}
                                                 </div>
                                                 <div>
                                                     <div className={`text-sm font-medium ${task.status === 'completed' ? 'text-text-dark' : 'text-text-dark'}`}>{task.title}</div>
                                                     {task.description && <div className="text-xs text-text-muted-light mt-1 leading-relaxed">{task.description}</div>}
                                                 </div>
                                             </div>
                                             
                                              <div className="flex items-center gap-3 shrink-0 ml-4">
                                                 <div className="flex items-center gap-2 bg-black/[0.03] px-2 py-1 rounded-sm">
                                                     {task.assignee.avatar ? (
                                                         <img src={task.assignee.avatar} alt={task.assignee.name} className="w-4 h-4 rounded-full" />
                                                     ) : (
                                                         <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white ${task.assignee.type === 'ai' ? 'bg-purple-500' : 'bg-orange-500'}`}>
                                                             {task.assignee.type === 'ai' ? 'AI' : 'U'}
                                                         </div>
                                                     )}
                                                     <span className="text-[10px] font-medium text-text-dark">{task.assignee.name}</span>
                                                 </div>
                                             </div>
                                         </div>
                                         
                                         {(task.outputLink || task.completedAt) && (
                                             <div className="flex items-center gap-4 mt-2 pl-7">
                                                 {task.completedAt && <span className="text-[10px] text-text-muted-light">Completed {task.completedAt}</span>}
                                                 {task.outputLink && (
                                                     <button className="text-[10px] font-medium text-blue-600 hover:underline flex items-center gap-1">
                                                         <span className="material-symbols-outlined text-[12px]">description</span>
                                                         {task.outputLink}
                                                     </button>
                                                 )}
                                             </div>
                                         )}
                                     </div>
                                 ))}
                             </div>
                         </div>
                     ))}
                </div>
            </div>
        </div>
    );
};

// Simplified Tree Item for Sidebar (Visual only for now)
const TreeItem: React.FC<{ node: FileNode; currentPath: FileNode[]; onNavigate: (n: FileNode) => void; depth?: number }> = ({ node, currentPath, onNavigate, depth = 0 }) => {
    const [isOpen, setIsOpen] = useState(true);
    const hasChildren = node.children && node.children.some(c => c.type === 'folder');
    
    // Only render folder nodes in tree
    if (node.type !== 'folder') return null;

    return (
        <div className="select-none">
            <div 
                className={`flex items-center gap-1.5 py-1 px-2 rounded-sm cursor-pointer hover:bg-black/5 transition-colors ${currentPath.includes(node) ? 'bg-black/5 font-medium text-text-dark' : 'text-text-muted-light'}`}
                style={{ paddingLeft: `${depth * 12 + 8}px` }}
                onClick={() => onNavigate(node)}
            >
                {hasChildren ? (
                    <span 
                        className="material-symbols-outlined text-[14px] opacity-60 hover:opacity-100"
                        onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                    >
                        {isOpen ? 'keyboard_arrow_down' : 'chevron_right'}
                    </span>
                ) : <span className="w-[14px]"></span>}
                <span className="material-symbols-outlined text-[16px] text-yellow-500">folder</span>
                <span className="text-[12px] truncate">{node.name}</span>
            </div>
            {isOpen && node.children && (
                <div>
                    {node.children.map(child => (
                        <TreeItem key={child.id} node={child} currentPath={currentPath} onNavigate={onNavigate} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};


// Reusable Section Component for collapsible panels
const Section: React.FC<{ 
    title: React.ReactNode; 
    children: React.ReactNode; 
    defaultOpen?: boolean;
    onExpand?: () => void;
}> = ({ title, children, defaultOpen = true, onExpand }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="px-4 py-5 border-b border-border-light/50">
      <div 
        className="flex items-center justify-between mb-3 px-1 group cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {typeof title === 'string' ? (
            <span className="text-[10px] font-semibold text-text-muted-light uppercase tracking-wide-caps opacity-80">{title}</span>
        ) : title}
        <div className="flex items-center gap-1">
          <span 
            className="material-symbols-outlined text-[16px] text-text-muted-light/60 group-hover:text-text-dark transition-colors" 
            title="Full Screen"
            onClick={(e) => { e.stopPropagation(); onExpand?.(); }}
          >
            open_in_full
          </span>
          <span className={`material-symbols-outlined text-[16px] text-text-muted-light/60 group-hover:text-text-dark transition-transform duration-200 ${isOpen ? '' : '-rotate-90'}`}>
            keyboard_arrow_down
          </span>
        </div>
      </div>
      
      {/* Animated container */}
      <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

const MissionControl: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [decisions, setDecisions] = useState<Decision[]>(initialDecisions);
  const [notes, setNotes] = useState<{[key: string]: string}>({});

  const handleDecision = (id: string, status: 'approved' | 'rejected') => {
      setDecisions(decisions.map(d => 
          d.id === id ? { ...d, status, notes: notes[id] || '', time: 'Just now' } : d
      ));
      // Clear note
      const newNotes = {...notes};
      delete newNotes[id];
      setNotes(newNotes);
  };

  const handleNoteChange = (id: string, text: string) => {
      setNotes(prev => ({...prev, [id]: text}));
  };
  
  const pendingDecisions = decisions.filter(d => d.status === 'pending');

  return (
    <>
        <aside className={`flex flex-col border-r border-border-light bg-background-panel-light relative z-[25] shadow-subtle transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'w-[48px] min-w-[48px]' : 'w-[15%] min-w-[220px]'}`}>
        {/* Header */}
        <div className={`h-12 border-b border-border-light flex items-center bg-background-panel-light shrink-0 transition-all ${isCollapsed ? 'justify-center' : 'px-4 justify-between'}`}>
            {!isCollapsed ? (
            <>
                <div className="flex items-center gap-2 overflow-hidden">
                <span className="font-sans text-xs font-semibold tracking-wide text-text-dark uppercase opacity-90 whitespace-nowrap">Mission Control</span>
                </div>
                <div className="flex gap-1 shrink-0">
                <button 
                    onClick={() => setIsCollapsed(true)}
                    className="text-text-muted-light hover:text-text-dark transition-colors p-1 rounded hover:bg-black/5" 
                    title="Minimize Panel"
                >
                    <span className="material-symbols-outlined text-[18px] font-normal">close</span>
                </button>
                </div>
            </>
            ) : (
            <button 
                onClick={() => setIsCollapsed(false)}
                className="text-text-muted-light hover:text-text-dark transition-colors p-1 rounded hover:bg-black/5" 
                title="Expand Panel"
            >
                <span className="material-symbols-outlined text-[18px] font-normal">last_page</span>
            </button>
            )}
        </div>

        {!isCollapsed ? (
            <div className="flex-1 overflow-y-auto custom-scrollbar animate-in fade-in duration-300">
            {/* Workspace Section */}
            <Section title="Workspace" onExpand={() => setActiveModal('workspace')}>
                <div className="space-y-0.5">
                <div className="flex items-center gap-2 px-1 py-1 rounded text-sm text-text-dark select-none">
                    <div className="w-2.5 h-2.5 bg-text-dark/80 rounded-[2px] ml-0.5 mr-1"></div>
                    <span className="font-medium text-[13px] tracking-tight text-text-dark">FCS Mechanical</span>
                </div>
                
                <div className="group/folder">
                    <div className="flex items-center gap-2 px-1 py-1 rounded text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors">
                    <span className="material-symbols-outlined text-[14px] text-text-muted-light/50 transition-transform rotate-90 ml-1">chevron_right</span>
                    <span className="material-symbols-outlined text-[16px] text-text-dark/60 font-light">folder_open</span>
                    <span className="text-[13px] text-text-dark tracking-tight">Market Research</span>
                    </div>
                    <div className="ml-[22px] border-l border-transparent space-y-[1px]">
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">article</span>
                        <span className="text-[12.5px] truncate tracking-tight">Business Intelligence - FCS Mechanical</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group relative">
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">analytics</span>
                        <span className="text-[12.5px] truncate tracking-tight">Instagram Analysis - FCS Mechanical</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-collab-agent ml-auto"></div>
                    </div>
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">table_chart</span>
                        <span className="text-[12.5px] truncate tracking-tight">Business Reviews - FCS Mechanical</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">article</span>
                        <span className="text-[12.5px] truncate tracking-tight">Property Analysis - 8921 Commercial</span>
                    </div>
                    </div>
                </div>

                <div className="group/folder mt-1">
                    <div className="flex items-center gap-2 px-1 py-1 rounded text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors">
                    <span className="material-symbols-outlined text-[14px] text-text-muted-light/50 transition-transform rotate-90 ml-1">chevron_right</span>
                    <span className="material-symbols-outlined text-[16px] text-text-dark/60 font-light">folder_open</span>
                    <span className="text-[13px] text-text-dark tracking-tight">Sales Strategy</span>
                    </div>
                    <div className="ml-[22px] border-l border-transparent space-y-[1px]">
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">article</span>
                        <span className="text-[12.5px] truncate tracking-tight">Personalized Messaging</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[14px] text-text-muted-light/50 ml-[-4px]">chevron_right</span>
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">folder</span>
                        <span className="text-[12.5px] truncate tracking-tight">Drip Campaign</span>
                    </div>
                    <div className="flex items-center gap-2.5 px-2 py-1 rounded text-sm text-text-muted-light hover:text-text-dark hover:bg-black/[0.03] cursor-pointer transition-colors group">
                        <span className="material-symbols-outlined text-[16px] text-text-muted-light/50 group-hover:text-text-muted-light/70 font-light">co_present</span>
                        <span className="text-[12.5px] truncate tracking-tight">Challenger Methodology Deck</span>
                    </div>
                    </div>
                </div>
                </div>
            </Section>

            {/* Sources Section */}
            <Section title="Sources" onExpand={() => setActiveModal('sources')}>
                <div className="space-y-1">
                <div className="group flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-all border border-transparent hover:border-black/[0.02]">
                    <span className="material-symbols-outlined text-text-muted-light/50 font-light shrink-0" style={{fontSize: '18px'}}>description</span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-sans text-[13px] font-medium truncate leading-tight tracking-tight">FCS Mechanical - Broker Package</span>
                        <span className="text-[11px] text-text-muted-light/60 truncate font-normal">PDF • 2.4 MB • Received Oct 12</span>
                    </div>
                    <span className="material-symbols-outlined text-[12px] text-text-muted-light/30 opacity-0 group-hover:opacity-100 transition-opacity">link</span>
                </div>
                
                <div className="group flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-all border border-transparent hover:border-black/[0.02] relative overflow-hidden">
                    <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-status-green/40 rounded-r-full"></div>
                    <span className="material-symbols-outlined text-text-muted-light/50 font-light shrink-0" style={{fontSize: '18px'}}>schedule</span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-sans text-[13px] font-medium truncate leading-tight tracking-tight">Business Intelligence Report</span>
                        <span className="text-[11px] text-text-muted-light/60 truncate font-normal flex items-center gap-1.5">
                            Internal • Generated Oct 18
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-status-green opacity-70"></div>
                        <span className="material-symbols-outlined text-[12px] text-text-muted-light/30 opacity-0 group-hover:opacity-100 transition-opacity">link</span>
                    </div>
                </div>

                <div className="group flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-all border border-transparent hover:border-black/[0.02]">
                    <span className="material-symbols-outlined text-text-muted-light/50 font-light shrink-0" style={{fontSize: '18px'}}>subtitles</span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-sans text-[13px] font-medium truncate leading-tight tracking-tight">Owner Call - James McCarthy</span>
                        <span className="text-[11px] text-text-muted-light/60 truncate font-normal">Transcript • 47 min • Oct 15</span>
                    </div>
                    <span className="material-symbols-outlined text-[12px] text-text-muted-light/30 opacity-0 group-hover:opacity-100 transition-opacity">link</span>
                </div>
                
                <div className="group flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-all border border-transparent hover:border-black/[0.02] relative overflow-hidden">
                    <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-status-blue/40 rounded-r-full"></div>
                    <span className="material-symbols-outlined text-text-muted-light/50 font-light shrink-0" style={{fontSize: '18px'}}>database</span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-sans text-[13px] font-medium truncate leading-tight tracking-tight">Demographics - 78701</span>
                        <span className="text-[11px] text-text-muted-light/60 truncate font-normal">Database • Census + Proprietary</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-status-blue opacity-70 animate-pulse"></div>
                        <span className="material-symbols-outlined text-[12px] text-text-muted-light/30 opacity-0 group-hover:opacity-100 transition-opacity">link</span>
                    </div>
                </div>
                
                <div className="group flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-all border border-transparent hover:border-black/[0.02] relative overflow-hidden">
                    <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-status-amber/40 rounded-r-full"></div>
                    <span className="material-symbols-outlined text-text-muted-light/50 font-light shrink-0" style={{fontSize: '18px'}}>public</span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-sans text-[13px] font-medium truncate leading-tight tracking-tight">BergCo Plumbing - Competitor</span>
                        <span className="text-[11px] text-text-muted-light/60 truncate font-normal">Web Crawl • bergcoplumbing.com</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-status-amber opacity-80"></div>
                        <span className="material-symbols-outlined text-[12px] text-text-muted-light/30 opacity-0 group-hover:opacity-100 transition-opacity">link</span>
                    </div>
                </div>
                
                <div className="group flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-text-dark hover:bg-black/[0.03] cursor-pointer transition-all border border-transparent hover:border-black/[0.02]">
                    <span className="material-symbols-outlined text-text-muted-light/50 font-light shrink-0" style={{fontSize: '18px'}}>mail</span>
                    <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                        <span className="font-sans text-[13px] font-medium truncate leading-tight tracking-tight">Broker Correspondence</span>
                        <span className="text-[11px] text-text-muted-light/60 truncate font-normal">Email • 12 threads • Filter: FCS</span>
                    </div>
                    <span className="material-symbols-outlined text-[12px] text-text-muted-light/30 opacity-0 group-hover:opacity-100 transition-opacity">link</span>
                </div>
                </div>
            </Section>

            {/* Decision Management */}
            <Section 
                title={<span className="text-[11px] font-semibold tracking-[0.5px] uppercase text-[#1a1a1a]/40">Decision Management</span>} 
                onExpand={() => setActiveModal('decisions')}
            >
                <div className="flex flex-col gap-3 pb-2">
                    {pendingDecisions.map(decision => {
                         const styles = getPriorityStyles(decision.priority);
                         return (
                            <div 
                                key={decision.id}
                                onClick={() => setActiveModal('decisions')}
                                className="group relative mx-0 rounded-lg pl-[18px] pr-4 py-[14px] hover:bg-black/[0.03] transition-colors cursor-pointer flex flex-col"
                            >
                                <div className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-[2px] ${styles.border}`}></div>
                                <div className="flex items-start gap-[10px]">
                                    <div className={`h-5 px-2 rounded-[10px] flex items-center justify-center shrink-0 ${styles.badgeBg}`}>
                                        <span className={`text-[10px] font-semibold tracking-[0.02em] ${styles.badgeText}`}>{decision.priority}</span>
                                    </div>
                                    <h3 className="flex-1 text-[14px] font-semibold text-[#1a1a1a] tracking-[-0.1px] leading-[1.3]">{decision.title}</h3>
                                    <span className={`text-[11px] font-medium shrink-0 leading-[1.3] pt-[1px] ${styles.timeText}`}>{decision.time}</span>
                                </div>
                                <div className="mt-2 ml-[30px] text-[13px] font-normal text-[#1a1a1a]/60 leading-[1.5]">
                                    {decision.description}
                                </div>
                            </div>
                         );
                    })}
                </div>
            </Section>

            {/* Task List */}
            <Section title="Task List" onExpand={() => setActiveModal('tasks')}>
                <div className="space-y-6">
                    <details className="group/section" open>
                        <summary 
                            className="flex items-center justify-between w-full mb-2 cursor-pointer select-none group-hover/section:text-text-dark transition-colors list-none outline-none"
                            onClick={(e) => { e.preventDefault(); setActiveModal('tasks'); }}
                        >
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[16px] text-text-muted-light group-open/section:rotate-90 transition-transform duration-200">chevron_right</span>
                                <span className="text-[12px] font-semibold text-text-dark">Prequalification</span>
                            </div>
                            <span className="text-[10px] text-text-muted-light font-medium">2/7 complete</span>
                        </summary>
                        <div className="flex flex-col gap-[1px]">
                            {[
                                { icon: "check", color: "#6B9E78", text: "Pull owner LinkedIn profile", owner: "Jana", done: true },
                                { icon: "check", color: "#6B9E78", text: "Review CIM financials", owner: "Financial Agent", done: true },
                                { icon: "progress_activity", color: "#5B8FA8", text: "Compile business intelligence report", owner: "Brian", loading: true },
                                { icon: "progress_activity", color: "#5B8FA8", text: "Run SWOT analysis on reviews", owner: "Analysis Agent", loading: true },
                                { icon: "radio_button_unchecked", color: "rgba(26,26,26,0.3)", text: "Assess management team background", owner: "Research Agent" },
                                { icon: "radio_button_unchecked", color: "rgba(26,26,26,0.3)", text: "Identify key deal risks", owner: "Risk Agent" },
                                { icon: "radio_button_unchecked", color: "rgba(26,26,26,0.3)", text: "Generate Go/No-Go recommendation", owner: "Orchestrator Agent" },
                            ].map((task, i) => (
                                <div key={i} className="flex items-center px-2 py-1.5 rounded hover:bg-black/[0.02] transition-colors gap-3 group" onClick={() => setActiveModal('tasks')}>
                                    <span className={`material-symbols-outlined text-[14px] ${task.loading ? 'animate-spin' : ''}`} style={{color: task.color}}>{task.icon}</span>
                                    <span className={`text-[12px] ${task.done ? 'text-text-muted-light line-through decoration-text-muted-light/50' : 'text-[#1a1a1a]'} flex-1 truncate`}>{task.text}</span>
                                    <span className="text-[11px] text-[#1a1a1a]/60 text-right">{task.owner}</span>
                                </div>
                            ))}
                        </div>
                    </details>
                    
                    <details className="group/section" open>
                        <summary 
                            className="flex items-center justify-between w-full mb-2 cursor-pointer select-none group-hover/section:text-text-dark transition-colors list-none outline-none"
                            onClick={(e) => { e.preventDefault(); setActiveModal('tasks'); }}
                        >
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[16px] text-text-muted-light group-open/section:rotate-90 transition-transform duration-200">chevron_right</span>
                                <span className="text-[12px] font-semibold text-text-dark">Sales Strategy</span>
                            </div>
                            <span className="text-[10px] text-text-muted-light font-medium">1/5 complete</span>
                        </summary>
                        <div className="flex flex-col gap-[1px]">
                            {[
                                { icon: "check", color: "#6B9E78", text: "Analyze competitor messaging", owner: "Research Agent", done: true },
                                { icon: "progress_activity", color: "#5B8FA8", text: "Draft personalized outreach sequence", owner: "Mosha", loading: true },
                                { icon: "progress_activity", color: "#5B8FA8", text: "Analyze Instagram presence", owner: "Social Media Agent", loading: true },
                                { icon: "radio_button_unchecked", color: "rgba(26,26,26,0.3)", text: "Build drip campaign workflow", owner: "Content Agent" },
                                { icon: "radio_button_unchecked", color: "rgba(26,26,26,0.3)", text: "Create challenger methodology deck", owner: "Strategy Agent" },
                            ].map((task, i) => (
                                <div key={i} className="flex items-center px-2 py-1.5 rounded hover:bg-black/[0.02] transition-colors gap-3 group" onClick={() => setActiveModal('tasks')}>
                                    <span className={`material-symbols-outlined text-[14px] ${task.loading ? 'animate-spin' : ''}`} style={{color: task.color}}>{task.icon}</span>
                                    <span className={`text-[12px] ${task.done ? 'text-text-muted-light line-through decoration-text-muted-light/50' : 'text-[#1a1a1a]'} flex-1 truncate`}>{task.text}</span>
                                    <span className="text-[11px] text-[#1a1a1a]/60 text-right">{task.owner}</span>
                                </div>
                            ))}
                        </div>
                    </details>
                </div>
            </Section>
            </div>
        ) : (
            <div className="flex-1 flex flex-col items-center py-6 animate-in fade-in duration-300">
            <div className="flex-1 flex items-center justify-center">
                <div className="rotate-[-90deg] whitespace-nowrap text-[10px] font-bold text-text-muted-light uppercase tracking-widest select-none">
                    Mission Control
                </div>
            </div>
            </div>
        )}
        </aside>

        {activeModal === 'workspace' && <FileExplorer onClose={() => setActiveModal(null)} />}
        {activeModal === 'sources' && <SourcesViewer onClose={() => setActiveModal(null)} />}
        {activeModal === 'decisions' && (
            <DecisionManager 
                decisions={decisions} 
                onClose={() => setActiveModal(null)}
                onDecision={handleDecision}
                notes={notes}
                onNoteChange={handleNoteChange}
            />
        )}
         {activeModal === 'tasks' && (
            <TaskManager 
                workflow={workflowData}
                onClose={() => setActiveModal(null)}
            />
        )}
    </>
  );
};

export default MissionControl;