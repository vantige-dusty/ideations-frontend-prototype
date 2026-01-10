import React, { useState } from 'react';

const CommandCenter: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`flex flex-col border-r border-border-light bg-background-panel-light relative z-20 shadow-subtle transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'w-[48px] min-w-[48px]' : 'w-[25%] min-w-[300px]'}`}>
      <div className={`h-12 border-b border-border-light flex items-center bg-background-panel-light shrink-0 z-10 transition-all ${isCollapsed ? 'justify-center' : 'px-4 justify-between'}`}>
        {!isCollapsed ? (
          <>
            <span className="font-sans text-sm font-medium text-text-dark whitespace-nowrap">Command Center</span>
            <button 
                onClick={() => setIsCollapsed(true)}
                className="text-text-muted-light hover:text-text-dark transition-colors p-1 rounded hover:bg-black/5" 
                title="Minimize Panel"
            >
              <span className="material-symbols-outlined text-[18px]">first_page</span>
            </button>
          </>
        ) : (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="text-text-muted-light hover:text-text-dark transition-colors p-1 rounded hover:bg-black/5" 
            title="Expand Panel"
          >
             <span className="material-symbols-outlined text-[18px]">last_page</span>
          </button>
        )}
      </div>

      {!isCollapsed ? (
        <>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 bg-background-panel-light animate-in fade-in duration-300">
                {/* Closed chat item */}
                <div className="group border border-transparent hover:border-border-light/50 p-1.5 -mx-1.5 transition-all">
                <div className="flex items-center gap-3 cursor-pointer">
                    <span className="material-symbols-outlined text-text-muted-light/60 text-[18px]">keyboard_arrow_down</span>
                    <div className="flex -space-x-2">
                    <img alt="Sara" className="w-6 h-6 rounded-full border-2 border-white bg-collab-sarah/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkUAoHSGusQNsxaqicxvp4uBfybeyjKhyaYxneLsgf4SKT1BImarECsC1pEuK3NeG4UcXBtw0Kd22_NmfLVa-NAxF74SjuvGPvILDE8odX71WLrDMUH0YFiNbi5TS4AauCPRtFpzCYOxQRxvouFazdQlIrKDcOMb9H1clsur17jlSPzWCA38OKaIFkPdajAGykjtFXF_k-A_--ntyh0JQ0xaOIiq1AUU6g7wU-IIapoyAGqw80EiURUA6miJoKnjMdheZI7OvY8tc"/>
                    <img alt="John" className="w-6 h-6 rounded-full border-2 border-white bg-collab-john/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk"/>
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-cmd-blue flex items-center justify-center">
                        <span className="material-symbols-outlined text-[12px] text-white">smart_toy</span>
                    </div>
                    </div>
                    <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-text-muted-light truncate">Run full due diligence on FCS Mechanical. I need the BI report, SWOT...</p>
                    </div>
                    <div className="flex items-center gap-2 text-[11px]">
                    <span className="text-text-muted-light/60">10:42 AM</span>
                    <span className="px-1.5 py-0.5 bg-[#6B9E78]/10 text-[#6B9E78] font-medium">Closed</span>
                    </div>
                </div>
                </div>

                {/* Orchestrator Msg */}
                <div className="flex items-start bg-[#5B8FA8]/[0.05] p-3 text-sm relative overflow-hidden border-l-2 border-[#5B8FA8]">
                <div className="flex flex-col gap-2 w-full">
                    <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-[#5B8FA8] text-[16px]">alt_route</span>
                    <span className="font-medium text-[#5B8FA8]">Orchestrator Agent</span>
                    <span className="text-text-muted-light text-[11px]">• Delegation</span>
                    </div>
                    <div className="text-text-dark">
                    Delegating to <span className="font-medium">Analyst_Agent_01</span>: Generate Comprehensive BI Report
                    </div>
                    <div className="text-xs text-text-muted-light mt-1 pl-6 border-l-2 border-border-light/50">
                    Source: Internal Database, Crunchbase API
                    </div>
                </div>
                </div>

                {/* Completed Msgs */}
                <div className="flex items-start bg-[#6B9E78]/[0.05] p-3 text-sm relative overflow-hidden border-l-2 border-[#6B9E78]">
                <div className="flex flex-col gap-2 w-full">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#6B9E78] text-[16px]">check_circle</span>
                        <span className="font-medium text-text-dark">Completed: Business Intelligence Report on FCS Mechanical</span>
                    </div>
                    <span className="text-[11px] text-text-muted-light">10:45 AM</span>
                    </div>
                    <a href="#" className="text-xs text-[#6B9E78] hover:underline pl-6 flex items-center gap-1 cursor-pointer">
                    Open in Workspace <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                    </a>
                </div>
                </div>

                <div className="flex items-start bg-[#6B9E78]/[0.05] p-3 text-sm relative overflow-hidden border-l-2 border-[#6B9E78]">
                <div className="flex flex-col gap-2 w-full">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#6B9E78] text-[16px]">check_circle</span>
                        <span className="font-medium text-text-dark">Completed: Business Reviews SWOT Analysis</span>
                    </div>
                    <span className="text-[11px] text-text-muted-light">10:46 AM</span>
                    </div>
                    <a href="#" className="text-xs text-[#6B9E78] hover:underline pl-6 flex items-center gap-1 cursor-pointer">
                    Open in Workspace <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                    </a>
                </div>
                </div>
                
                <div className="flex items-start bg-[#6B9E78]/[0.05] p-3 text-sm relative overflow-hidden border-l-2 border-[#6B9E78]">
                <div className="flex flex-col gap-2 w-full">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#6B9E78] text-[16px]">check_circle</span>
                        <span className="font-medium text-text-dark">Completed: Social Media Performance Analysis - Facebook</span>
                    </div>
                    <span className="text-[11px] text-text-muted-light">10:47 AM</span>
                    </div>
                    <a href="#" className="text-xs text-[#6B9E78] hover:underline pl-6 flex items-center gap-1 cursor-pointer">
                    Open in Workspace <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                    </a>
                </div>
                </div>

                {/* Error Msg */}
                <div className="flex items-start bg-[#C9524A]/[0.05] p-3 text-sm relative overflow-hidden border-l-2 border-[#C9524A]">
                <div className="flex flex-col gap-1 w-full">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#C9524A]">
                        <span className="material-symbols-outlined text-[16px]">warning</span>
                        <span className="font-medium">Error: Social Media Performance Analysis - Instagram</span>
                    </div>
                    <span className="text-[11px] text-text-muted-light">10:47 AM</span>
                    </div>
                    <div className="text-text-dark/80 pl-6 text-xs">
                    API Rate Limit Exceeded. Retrying in background...
                    </div>
                </div>
                </div>
                
                {/* Lists */}
                <div className="flex items-center justify-between py-1 px-2 hover:bg-black/[0.02] cursor-pointer group">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <span className="material-symbols-outlined text-[#6B9E78] text-[14px]">check</span>
                        <span className="text-[11px] text-text-muted-light font-medium whitespace-nowrap">Completed:</span>
                        <span className="text-[12px] text-text-dark truncate">Financial Variance Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-text-muted-light">10:48 AM</span>
                        <span className="material-symbols-outlined text-text-muted-light/40 text-[14px]">expand_more</span>
                    </div>
                </div>
                <div className="flex items-center justify-between py-1 px-2 hover:bg-black/[0.02] cursor-pointer group">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <span className="material-symbols-outlined text-[#5B8FA8] text-[14px] animate-spin">progress_activity</span>
                        <span className="text-[11px] text-[#5B8FA8] font-medium whitespace-nowrap">Running:</span>
                        <span className="text-[12px] text-text-dark truncate">Review Sentiment to Revenue Correlation (62%)</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-text-muted-light">10:49 AM</span>
                        <span className="material-symbols-outlined text-text-muted-light/40 text-[14px]">expand_more</span>
                    </div>
                </div>

                <div className="flex items-start bg-[#6B9E78]/[0.05] p-3 text-sm relative overflow-hidden border-l-2 border-[#6B9E78]">
                <div className="flex flex-col gap-2 w-full">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#6B9E78] text-[16px]">check_circle</span>
                        <span className="font-medium text-text-dark">Completed: Real Estate Property Analysis</span>
                    </div>
                    <span className="text-[11px] text-text-muted-light">10:52 AM</span>
                    </div>
                    <div className="pl-6 text-xs text-text-dark/70 truncate">
                        8921 Commercial Park Rd, Cowboy Hat, TX 78701
                    </div>
                    <a href="#" className="text-xs text-[#6B9E78] hover:underline pl-6 flex items-center gap-1 cursor-pointer">
                    Open in Workspace <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
                    </a>
                </div>
                </div>

                {/* Active Chat */}
                <div className="pt-4 border-t border-border-light/50">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                        <img alt="Sara" className="w-6 h-6 rounded-full border-2 border-white bg-collab-sarah/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkUAoHSGusQNsxaqicxvp4uBfybeyjKhyaYxneLsgf4SKT1BImarECsC1pEuK3NeG4UcXBtw0Kd22_NmfLVa-NAxF74SjuvGPvILDE8odX71WLrDMUH0YFiNbi5TS4AauCPRtFpzCYOxQRxvouFazdQlIrKDcOMb9H1clsur17jlSPzWCA38OKaIFkPdajAGykjtFXF_k-A_--ntyh0JQ0xaOIiq1AUU6g7wU-IIapoyAGqw80EiURUA6miJoKnjMdheZI7OvY8tc"/>
                        <img alt="Jason" className="w-6 h-6 rounded-full border-2 border-white bg-gray-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk"/>
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-purple-500 flex items-center justify-center text-white text-[10px]">RA</div>
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-orange-500 flex items-center justify-center text-white text-[10px]">FA</div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[12px] font-medium text-text-dark leading-tight">Sara, Jason, Risk Agent, Financial Agent</span>
                        <span className="text-[10px] text-text-muted-light leading-tight">Topic: P0 (Broker CIM vs Prediction)</span>
                    </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] text-text-muted-light">2:34 PM</span>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-status-blue/10 text-status-blue">
                        <div className="w-1.5 h-1.5 bg-status-blue rounded-full animate-pulse"></div>
                        <span className="text-[9px] font-bold uppercase tracking-wider">Active</span>
                    </div>
                    </div>
                </div>

                <div className="space-y-4 pl-2 border-l border-border-light/30 ml-3">
                    <div className="flex gap-3 relative">
                        <img alt="Sara" className="w-6 h-6 rounded-full bg-collab-sarah/20 shrink-0 mt-0.5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkUAoHSGusQNsxaqicxvp4uBfybeyjKhyaYxneLsgf4SKT1BImarECsC1pEuK3NeG4UcXBtw0Kd22_NmfLVa-NAxF74SjuvGPvILDE8odX71WLrDMUH0YFiNbi5TS4AauCPRtFpzCYOxQRxvouFazdQlIrKDcOMb9H1clsur17jlSPzWCA38OKaIFkPdajAGykjtFXF_k-A_--ntyh0JQ0xaOIiq1AUU6g7wU-IIapoyAGqw80EiURUA6miJoKnjMdheZI7OvY8tc"/>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-baseline gap-2">
                                <span className="text-[13px] font-medium text-text-dark">Sara</span>
                                <span className="text-[10px] text-text-muted-light">2:35 PM</span>
                            </div>
                            <p className="text-[13px] text-text-dark leading-snug">The CIM shows $1.2M EBITDA but our model predicted $1.4-1.5M for this location and niche. What's causing the gap?</p>
                        </div>
                    </div>

                    <div className="flex gap-3 relative">
                        <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center shrink-0 mt-0.5 shadow-glow-orange">
                            <span className="material-symbols-outlined text-white text-[14px]">analytics</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-baseline gap-2">
                                <span className="text-[13px] font-medium text-text-dark">Financial Analyst Agent</span>
                                <span className="bg-black/5 text-text-muted-light text-[9px] px-1 border border-black/5">AI</span>
                                <span className="text-[10px] text-text-muted-light">2:35 PM</span>
                            </div>
                            <div className="text-[13px] text-text-dark leading-snug">
                                I've identified three potential factors causing the EBITDA divergence:
                                <ul className="list-disc list-outside ml-4 text-[13px] text-text-dark leading-snug space-y-1 mt-1">
                                    <li><span className="font-medium">Owner Salary Add-back:</span> $150k above market rate.</li>
                                    <li><span className="font-medium">Legal Expense:</span> One-time litigation settlement of $85k recorded as opex.</li>
                                    <li><span className="font-medium">Marketing Spend:</span> Under-spending by 40% vs industry benchmark.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 relative">
                        <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center shrink-0 mt-0.5 shadow-glow-purple">
                            <span className="material-symbols-outlined text-white text-[14px]">security</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-baseline gap-2">
                                <span className="text-[13px] font-medium text-text-dark">Risk Assessment Agent</span>
                                <span className="bg-black/5 text-text-muted-light text-[9px] px-1 border border-black/5">AI</span>
                                <span className="text-[10px] text-text-muted-light">2:36 PM</span>
                            </div>
                            <p className="text-[13px] text-text-dark leading-snug">
                                Correlating with the review analysis: The "understaffing" complaints suggest they are running lean to boost short-term margins, yet EBITDA is still low. This points to significant operational inefficiency or margin compression from untracked costs.
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-2 py-1 px-1 ml-9">
                        <span className="material-symbols-outlined text-text-muted-light text-[14px]">arrow_forward</span>
                        <span className="text-[11px] font-mono text-purple-600">cross_reference(dates=reviews.dates, revenue=revenue.daily)</span>
                        <span className="text-[10px] text-text-muted-light ml-auto">2:36 PM</span>
                        <span className="material-symbols-outlined text-text-muted-light/40 text-[14px]">expand_more</span>
                    </div>

                    <div className="flex gap-3 relative mt-2">
                        <img alt="Jason" className="w-6 h-6 rounded-full bg-gray-200 shrink-0 mt-0.5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk"/>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-baseline gap-2">
                                <span className="text-[13px] font-medium text-text-dark">Jason</span>
                                <span className="text-[10px] text-text-muted-light">2:38 PM</span>
                            </div>
                            <p className="text-[13px] text-text-dark leading-snug">Can we quantify the revenue impact from the negative reviews?</p>
                        </div>
                    </div>
                </div>
                </div>

                {/* Action Detected Alert */}
                <div className="flex flex-col gap-2 p-3 bg-[#C9A052]/10 border-l-2 border-[#C9A052] mt-2">
                    <div className="flex items-center gap-2 text-[#C9A052] mb-1">
                        <span className="material-symbols-outlined text-[18px]">bolt</span>
                        <span className="text-[11px] font-bold uppercase tracking-wide">Action Detected</span>
                    </div>
                    <div className="text-[13px] text-text-dark leading-snug">
                        Jason is asking for a quantification of revenue impact. I can launch a predictive impact analysis task.
                    </div>
                    <div className="flex gap-2 mt-2">
                        <button className="bg-white border border-[#C9A052]/30 hover:bg-[#C9A052]/5 text-[#996E2A] text-[11px] font-semibold px-3 py-1.5 shadow-sm transition-colors">
                            Create Task for Analysis Agent
                        </button>
                        <button className="text-text-muted-light hover:text-text-dark text-[11px] font-medium px-2 py-1.5 transition-colors">
                            Ignore
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Bottom Inputs */}
            <div className="px-2 pt-2 border-t border-border-light bg-background-panel-light z-30 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex w-full items-center justify-between px-1 mb-2">
                    <div className="flex items-center w-full">
                        <button className="flex-1 pb-1.5 text-[11px] font-medium text-text-dark border-b-2 border-text-dark transition-colors text-center">Conversations</button>
                        <div className="w-[1px] h-3 bg-border-light mx-1 mb-1"></div>
                        <button className="flex-1 pb-1.5 text-[11px] font-medium text-text-muted-light border-b-2 border-transparent hover:text-text-dark transition-colors text-center">Orchestration</button>
                        <div className="w-[1px] h-3 bg-border-light mx-1 mb-1"></div>
                        <button className="flex-1 pb-1.5 text-[11px] font-medium text-text-muted-light border-b-2 border-transparent hover:text-text-dark transition-colors text-center">Tools</button>
                        <div className="w-[1px] h-3 bg-border-light mx-1 mb-1"></div>
                        <button className="flex-1 pb-1.5 text-[11px] font-medium text-text-muted-light border-b-2 border-transparent hover:text-text-dark transition-colors text-center">Reports</button>
                        <div className="w-[1px] h-3 bg-border-light mx-1 mb-1"></div>
                        <button className="flex-1 pb-1.5 text-[11px] font-medium text-text-muted-light border-b-2 border-transparent hover:text-text-dark transition-colors text-center">Actions</button>
                        <div className="w-[1px] h-3 bg-border-light mx-1 mb-1"></div>
                        <button className="px-2 pb-1.5 text-text-muted-light hover:text-text-dark transition-colors">
                            <span className="material-symbols-outlined text-[16px]">more_horiz</span>
                        </button>
                    </div>
                </div>
                
                <div className="relative mb-2">
                    <input className="w-full bg-background-light border border-border-light py-2.5 pl-3 pr-9 text-sm text-text-dark focus:ring-1 focus:ring-primary-accent focus:border-primary-accent placeholder-text-muted-light shadow-inner transition-all outline-none" placeholder="Message..." type="text"/>
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted-light hover:text-primary-accent transition-colors">
                        <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                    </button>
                </div>
                
                <div className="flex items-center justify-between px-1 pb-3">
                    <button className="text-[11px] font-medium text-text-muted-light hover:text-text-dark flex items-center gap-1 transition-colors">
                        <span className="material-symbols-outlined text-[14px]">attach_file</span> Attach
                    </button>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-success-green shadow-[0_0_4px_rgba(52,199,89,0.5)]"></div>
                        <span className="text-[10px] font-medium text-success-green">4 Agents Active</span>
                    </div>
                </div>
            </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center py-6 animate-in fade-in duration-300">
             <div className="flex-1 flex items-center justify-center">
                <div className="rotate-[-90deg] whitespace-nowrap text-[10px] font-bold text-text-muted-light uppercase tracking-widest select-none">
                    Command Center
                </div>
            </div>
        </div>
      )}
    </aside>
  );
};

export default CommandCenter;