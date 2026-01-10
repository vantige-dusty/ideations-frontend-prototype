import React from 'react';

const Editor: React.FC = () => {
  return (
    <main className="flex-1 flex flex-col min-w-0 bg-background-light relative shadow-subtle">
      {/* Tab Bar */}
      <div className="h-11 border-b border-border-light flex items-end px-2 bg-background-panel-light z-20 shadow-sm space-x-1">
        <div className="relative px-4 py-2.5 bg-background-light border-t border-l border-r border-border-light rounded-t-lg shadow-sm z-10 group cursor-default">
          <div className="flex items-center gap-2 text-xs font-semibold text-text-dark">
            <span className="material-symbols-outlined text-primary-accent" style={{fontSize: '16px'}}>article</span>
            <span>Acquisition Strategy</span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary-accent ml-1" title="Unsaved changes"></div>
          </div>
          <div className="absolute bottom-[-1px] left-0 right-0 h-1 bg-background-light"></div>
        </div>
        <div className="px-4 py-2.5 border-b border-transparent hover:bg-black/5 rounded-t-lg cursor-pointer text-text-muted-light transition-colors">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="material-symbols-outlined" style={{fontSize: '16px'}}>table_chart</span>
            <span>Spreadsheet</span>
          </div>
        </div>
        <div className="px-4 py-2.5 border-b border-transparent hover:bg-black/5 rounded-t-lg cursor-pointer text-text-muted-light transition-colors">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="material-symbols-outlined" style={{fontSize: '16px'}}>slideshow</span>
            <span>Slide Deck</span>
          </div>
        </div>
        <div className="px-4 py-2.5 border-b border-transparent hover:bg-black/5 rounded-t-lg cursor-pointer text-text-muted-light transition-colors">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="material-symbols-outlined" style={{fontSize: '16px'}}>dashboard</span>
            <span>Dashboard</span>
          </div>
        </div>
        
        <div className="flex-1"></div>
        
        {/* Collaborators */}
        <div className="flex items-center gap-4 mb-2">
          <div className="flex -space-x-2">
            <img alt="User 1" className="w-7 h-7 rounded-full border-2 border-background-light shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkUAoHSGusQNsxaqicxvp4uBfybeyjKhyaYxneLsgf4SKT1BImarECsC1pEuK3NeG4UcXBtw0Kd22_NmfLVa-NAxF74SjuvGPvILDE8odX71WLrDMUH0YFiNbi5TS4AauCPRtFpzCYOxQRxvouFazdQlIrKDcOMb9H1clsur17jlSPzWCA38OKaIFkPdajAGykjtFXF_k-A_--ntyh0JQ0xaOIiq1AUU6g7wU-IIapoyAGqw80EiURUA6miJoKnjMdheZI7OvY8tc"/>
            <img alt="User 2" className="w-7 h-7 rounded-full border-2 border-background-light shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsNF-161TJE7x8XCP-DFj7CeJfxsODmTPtzWmiPMrU6E304hesU2XkVsoIi9U3U89fUChuKbYe8EuKvOeTMxCPEqR3seLqJzYHqNqL8x8hyEMPBqcPImDz3l1vl8O9oCH-pvSUxXFeCeeJfMJkgEjVZiBtjx8Rh20KiUgXwRf3R4lgfc6wzdhf1xj0Oay33hggcEkUvqPVOj3B4GDUySCkqO-1c13F8qvb5xvBQ3g9xR7j17AxBT_nyxdp8bsmIkcUVtvh5VcxQgk"/>
            <div className="w-7 h-7 rounded-full bg-primary-accent flex items-center justify-center border-2 border-background-light relative z-10 primary-glow shadow-sm">
              <span className="material-symbols-outlined text-white text-[16px] font-normal">smart_toy</span>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-success-green rounded-full border-2 border-background-light"></span>
            </div>
          </div>
          <div className="h-4 w-[1px] bg-border-light mx-1"></div>
          <div className="flex items-center gap-1.5 bg-background-light px-2 py-1 rounded-full border border-border-light shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-success-green"></div>
            <span className="text-[10px] font-semibold text-text-muted-light uppercase tracking-wider">Synced</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="h-10 border-b border-border-light bg-background-light flex items-center px-4 justify-between select-none z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 border-r border-border-light pr-3">
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors" title="Undo"><span className="material-symbols-outlined text-[18px] font-normal">undo</span></button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors" title="Redo"><span className="material-symbols-outlined text-[18px] font-normal">redo</span></button>
          </div>
          <div className="flex items-center gap-2 border-r border-border-light pr-3">
            <div className="relative group">
              <button className="flex items-center gap-1 text-xs font-medium text-text-dark hover:bg-black/5 px-2 py-1 rounded transition-colors">
                Normal Text
                <span className="material-symbols-outlined text-[14px] font-normal">expand_more</span>
              </button>
            </div>
            <div className="h-4 w-[1px] bg-border-light mx-1"></div>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors font-semibold" title="Bold">B</button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors italic" title="Italic">I</button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors underline" title="Underline">U</button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors line-through" title="Strikethrough">S</button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors font-mono" title="Code">&lt;/&gt;</button>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors" title="Align Left"><span className="material-symbols-outlined text-[18px] font-normal">format_align_left</span></button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors" title="Align Center"><span className="material-symbols-outlined text-[18px] font-normal">format_align_center</span></button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors" title="Bulleted List"><span className="material-symbols-outlined text-[18px] font-normal">format_list_bulleted</span></button>
            <button className="p-1 hover:bg-black/5 rounded text-text-muted-light hover:text-text-dark transition-colors" title="Numbered List"><span className="material-symbols-outlined text-[18px] font-normal">format_list_numbered</span></button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-text-muted-light font-medium">Last saved 1m ago</span>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 overflow-y-auto relative p-8 md:px-12 lg:px-20 xl:px-32 bg-background-panel-light">
        <div className="max-w-3xl mx-auto w-full mb-8">
          <h1 className="text-4xl font-bold text-text-dark mb-2">Acquisition Strategy Analysis</h1>
          <h2 className="text-xl text-text-muted-light font-medium mb-4">Target: FCS Mechanical</h2>
          <div className="flex gap-3 text-sm text-text-muted-light font-medium border-b border-border-light pb-4">
            <span>Created: Oct 24, 2023</span>
            <span>•</span>
            <span>Owner: Sarah J.</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto w-full font-sans text-lg leading-relaxed text-text-dark space-y-8 pb-40">
          <p className="text-base text-text-muted-light">This document outlines the preliminary acquisition strategy for <span className="text-text-dark font-semibold">FCS Mechanical</span>, a commercial plumbing and HVAC service provider. The analysis synthesizes data from business intelligence reports, public reviews, social media sentiment, and real estate property records.</p>
          
          <section>
            <h3 className="flex items-center gap-2 text-lg font-bold text-text-dark mb-3">
              <span className="flex items-center justify-center w-6 h-6 rounded bg-black/5 text-text-dark text-xs">1</span>
              Business Intelligence Report
            </h3>
            <div className="bg-white border-l-4 border-primary-accent pl-4 py-2 rounded-r-lg shadow-sm">
              <p className="text-sm text-text-dark leading-relaxed">
                FCS Mechanical specializes in large-scale commercial installations and maintenance.
                <br/><br/>
                <strong className="font-semibold">Products & Services:</strong> Commercial HVAC systems, industrial plumbing retrofits, preventative maintenance contracts.
                <br/><strong className="font-semibold">Differentiators:</strong> 24/7 emergency response fleet, proprietary inventory management system.
                <br/><strong className="font-semibold">Key Partnerships:</strong> Carrier Enterprise, Ferguson HVAC.
                <br/><strong className="font-semibold">Primary Industries:</strong> Healthcare, Education, and Commercial Real Estate.
              </p>
            </div>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-lg font-bold text-text-dark mb-3">
              <span className="flex items-center justify-center w-6 h-6 rounded bg-black/5 text-text-dark text-xs">2</span>
              Business Reviews SWOT Analysis
            </h3>
            <div className="bg-agent-bg border border-border-light rounded-xl p-4 shadow-sm relative">
              <div className="absolute -top-1 right-2">
                <span className="relative">
                  <span className="absolute -top-1 -right-0.5 h-4 w-0.5 bg-info-blue animate-pulse"></span>
                  <span className="absolute -top-4 -right-2 bg-info-blue text-white text-[8px] px-1 rounded shadow-glow-purple">Analyst_AI</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-success-green mb-2">
                    <span className="material-symbols-outlined text-[16px]">thumb_up</span> Strengths
                  </h4>
                  <ul className="list-disc list-inside text-sm text-text-dark space-y-1 ml-1">
                    <li>High technician reliability <span className="text-xs text-text-muted-light">(Google Places: 4.8/5)</span></li>
                    <li>Strong local brand recognition in Cowboy Hat, TX</li>
                    <li>"Honest pricing" frequently mentioned</li>
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-primary-accent mb-2">
                    <span className="material-symbols-outlined text-[16px]">thumb_down</span> Weaknesses
                  </h4>
                  <ul className="list-disc list-inside text-sm text-text-dark space-y-1 ml-1">
                    <li>Scheduling delays during peak season <span className="text-xs text-text-muted-light">(Yelp)</span></li>
                    <li>Legacy billing system complaints</li>
                    <li>Slow email response times</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-lg font-bold text-text-dark mb-3">
              <span className="flex items-center justify-center w-6 h-6 rounded bg-black/5 text-text-dark text-xs">3</span>
              Social Media Performance Analysis
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-border-light rounded-lg bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-blue-700">Facebook</span>
                  <span className="bg-success-green/10 text-success-green text-[10px] font-bold px-2 py-0.5 rounded-full">Positive</span>
                </div>
                <p className="text-sm text-text-dark">High engagement on community outreach posts. Effective local targeting for recruitment ads.</p>
              </div>
              <div className="p-4 border border-border-light rounded-lg bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-pink-600">Instagram</span>
                  <span className="bg-gray-100 text-text-muted-light text-[10px] font-bold px-2 py-0.5 rounded-full">Low Activity</span>
                </div>
                <p className="text-sm text-text-dark">Visual portfolio of completed projects is underutilized. Last post was 4 months ago.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-lg font-bold text-text-dark mb-3">
              <span className="flex items-center justify-center w-6 h-6 rounded bg-black/5 text-text-dark text-xs">4</span>
              Real Estate Property Analysis
            </h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[80px]">location_city</span>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-white p-2 rounded-md shadow-sm border border-border-light">
                  <span className="material-symbols-outlined text-primary-accent">location_on</span>
                </div>
                <div>
                  <div className="font-bold text-text-dark text-lg leading-tight">8921 Commercial Park Rd</div>
                  <div className="text-sm text-text-muted-light">Cowboy Hat, TX 78701</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-sm">
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span className="text-text-muted-light">Parcel Size</span>
                  <span className="font-medium text-text-dark">2.45 Acres</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span className="text-text-muted-light">Building Size</span>
                  <span className="font-medium text-text-dark">18,500 sq ft</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span className="text-text-muted-light">Ownership</span>
                  <span className="font-medium text-text-dark">FCS Holdings LLC</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span className="text-text-muted-light">Est. Annual Taxes</span>
                  <span className="font-medium text-text-dark">$42,000</span>
                </div>
                <div className="col-span-2 mt-2 bg-white p-3 rounded border border-border-light flex gap-3 items-start">
                  <span className="material-symbols-outlined text-warning-yellow text-[18px] mt-0.5">warning</span>
                  <div>
                    <span className="block text-xs font-bold text-text-dark uppercase tracking-wide">Risk Factors</span>
                    <span className="text-xs text-text-muted-light">Flood Zone X (Minimal), Hail Risk (High). Roof replacement recommended within 2 years.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

           <section>
            <h3 className="flex items-center gap-2 text-lg font-bold text-text-dark mb-3">
                <span className="flex items-center justify-center w-6 h-6 rounded bg-black/5 text-text-dark text-xs">5</span>
                SEO Performance Analysis
            </h3>
            <p className="text-sm text-text-dark mb-2">
                FCS Mechanical ranks in the top 3 for "Commercial Plumbing Texas" but lacks visibility for "Emergency HVAC Repair".
            </p>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                <div className="h-full bg-success-green w-[65%]" title="Organic Traffic"></div>
                <div className="h-full bg-info-blue w-[20%]" title="Paid Traffic"></div>
                <div className="h-full bg-gray-300 w-[15%]" title="Direct"></div>
            </div>
            <div className="flex justify-between text-[10px] text-text-muted-light mt-1">
                <span>Organic (65%)</span>
                <span>Paid (20%)</span>
                <span>Direct (15%)</span>
            </div>
          </section>

          {/* Interactive Agent Overlay */}
          <div className="relative inline-block mt-4">
            <span className="text-text-dark text-lg">Next steps involve a detailed technical audit of the facility.</span>
            <span className="absolute top-1 bottom-1 -right-[2px] w-[2px] bg-orange-500 cursor-blink shadow-glow-orange"></span>
            
            <div className="absolute -top-5 -right-[2px] bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-t-sm rounded-br-sm shadow-sm z-20 whitespace-nowrap">
              Sarah (Human)
            </div>
            
            <div className="absolute top-9 left-0 w-64 bg-background-panel-light border border-border-light rounded-lg shadow-panel-shadow overflow-hidden z-50 flex flex-col animate-in fade-in zoom-in-95 duration-100 ring-1 ring-black/5">
              <div className="px-3 py-2 border-b border-border-light text-[10px] font-medium text-text-muted-light uppercase tracking-wider">
                FastMCP Tools
              </div>
              <button className="w-full text-left px-3 py-2 flex items-center gap-3 hover:bg-orange-500/10 hover:text-orange-600 transition-colors group">
                <div className="w-6 h-6 rounded bg-background-light flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[16px] font-normal">engineering</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-text-dark">Schedule Site Inspector</span>
                  <span className="text-[10px] text-text-muted-light">Book technician visit</span>
                </div>
              </button>
              <button className="w-full text-left px-3 py-2 flex items-center gap-3 bg-orange-500/10 text-orange-600 group border-l-2 border-orange-500">
                <div className="w-6 h-6 rounded bg-orange-500 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px] text-white font-normal">request_quote</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium">Request Property Appraisal</span>
                  <span className="text-[10px] text-orange-600/70">External vendor request</span>
                </div>
                <span className="ml-auto text-[10px] font-medium text-text-muted-light">↵</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background-panel-light to-transparent pointer-events-none"></div>
      </div>
    </main>
  );
};

export default Editor;
